#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# ChinaBuddy 网站一键部署脚本
# 支持: Docker 部署 + Nginx 反向代理 + Cloudflare CDN
# ============================================================

BLOG_DIR="/opt/getchinabuddy"
DOMAIN=""
USE_DOCKER=true
SETUP_NGINX=false

# --- 颜色输出 ---
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

info()  { echo -e "${GREEN}[INFO]${NC} $*"; }
warn()  { echo -e "${YELLOW}[WARN]${NC} $*"; }
error() { echo -e "${RED}[ERROR]${NC} $*"; exit 1; }

# --- 参数解析 ---
usage() {
  echo "用法: ./deploy.sh [选项]"
  echo ""
  echo "选项:"
  echo "  -d, --domain DOMAIN    绑定域名 (例如 getchinabuddy.com)"
  echo "  -n, --nginx            自动配置 Nginx 反向代理 + SSL"
  echo "  --no-docker            使用 PM2 直接部署 (不用 Docker)"
  echo "  -h, --help             显示帮助"
  echo ""
  echo "示例:"
  echo "  ./deploy.sh -d getchinabuddy.com -n        # Docker + Nginx + SSL"
  echo "  ./deploy.sh -d getchinabuddy.com -n --no-docker  # PM2 + Nginx + SSL"
  echo "  ./deploy.sh                                # 仅 Docker, 端口 3000"
}

while [[ $# -gt 0 ]]; do
  case $1 in
    -d|--domain)  DOMAIN="$2"; shift 2 ;;
    -n|--nginx)   SETUP_NGINX=true; shift ;;
    --no-docker)  USE_DOCKER=false; shift ;;
    -h|--help)    usage; exit 0 ;;
    *)            error "未知参数: $1" ;;
  esac
done

# ============================================================
# 1. 检查环境
# ============================================================
info "检查环境..."

if [ "$USE_DOCKER" = true ]; then
  command -v docker >/dev/null 2>&1 || error "未安装 Docker，请先运行: curl -fsSL https://get.docker.com | sh"
  command -v docker compose >/dev/null 2>&1 || error "未安装 Docker Compose V2"
else
  command -v node >/dev/null 2>&1 || error "未安装 Node.js，请先安装 Node.js 22+"
fi

if [ "$SETUP_NGINX" = true ]; then
  command -v nginx >/dev/null 2>&1 || error "未安装 Nginx，请先运行: apt install -y nginx"
  command -v certbot >/dev/null 2>&1 || warn "未安装 Certbot，将跳过 SSL 证书申请"
fi

# ============================================================
# 2. 创建项目目录
# ============================================================
info "创建项目目录: $BLOG_DIR"
sudo mkdir -p "$BLOG_DIR"
sudo chown "$(whoami)" "$BLOG_DIR"

# 如果已有代码，先备份
if [ -d "$BLOG_DIR/.git" ]; then
  info "检测到已有项目，拉取最新代码..."
  cd "$BLOG_DIR"
  git pull || warn "git pull 失败，继续使用现有代码"
else
  info "请将代码上传到 $BLOG_DIR"
  info "方式一: git clone <你的仓库> $BLOG_DIR"
  info "方式二: scp -r ./* $BLOG_DIR/"
  if [ ! -f "$BLOG_DIR/package.json" ]; then
    error "目录 $BLOG_DIR 中没有项目代码，请先上传"
  fi
  cd "$BLOG_DIR"
fi

# ============================================================
# 3. 配置环境变量
# ============================================================
if [ ! -f "$BLOG_DIR/.env.production" ]; then
  warn "未找到 .env.production，请手动创建并填写 R2 配置"
  echo ""
  echo "  cat > $BLOG_DIR/.env.production << 'EOF'"
  echo "  R2_ACCOUNT_ID=你的account_id"
  echo "  R2_ACCESS_KEY_ID=你的access_key"
  echo "  R2_SECRET_ACCESS_KEY=你的secret_key"
  echo "  R2_BUCKET_NAME=chinabuddy-assets"
  echo "  R2_CUSTOM_DOMAIN=assets.getchinabuddy.com"
  echo "  EOF"
  echo ""
  read -p "已配置好环境变量？(y/n) " -n 1 -r
  echo
  [[ ! $REPLY =~ ^[Yy]$ ]] && error "请先配置 .env.production"
fi

# ============================================================
# 4. 部署
# ============================================================
if [ "$USE_DOCKER" = true ]; then
  info "Docker 部署模式..."

  # 构建镜像
  info "构建 Docker 镜像 (首次可能需要几分钟)..."
  docker compose build --no-cache

  # 启动服务
  info "启动服务..."
  docker compose up -d

  # 等待健康检查
  info "等待服务启动..."
  sleep 10

  if docker compose ps | grep -q "healthy\|running"; then
    info "服务启动成功!"
  else
    warn "服务可能未完全启动，检查日志: docker compose logs"
  fi

else
  # PM2 直接部署
  info "PM2 部署模式..."

  # 安装依赖
  npm ci

  # 构建
  info "构建项目..."
  npm run build

  # 安装 PM2
  command -v pm2 >/dev/null 2>&1 || npm install -g pm2

  # 停止旧进程
  pm2 delete getchinabuddy 2>/dev/null || true

  # 启动
  info "启动服务..."
  pm2 start npm --name "getchinabuddy" -- start
  pm2 save

  # 设置开机自启
  pm2 startup 2>/dev/null || warn "PM2 开机自启设置失败，请手动执行: pm2 startup"

  info "PM2 服务已启动!"
fi

# ============================================================
# 5. Nginx 反向代理
# ============================================================
if [ "$SETUP_NGINX" = true ]; then
  if [ -z "$DOMAIN" ]; then
    error "使用 --nginx 需要同时指定 --domain"
  fi

  info "配置 Nginx 反向代理: $DOMAIN"

  cat > /tmp/getchinabuddy-nginx << EOF
server {
    listen 80;
    server_name ${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;

        # 资源下载 - 增大超时和缓冲
        proxy_read_timeout 300s;
        proxy_buffering off;
        client_max_body_size 50m;
    }
}
EOF

  sudo cp /tmp/getchinabuddy-nginx /etc/nginx/sites-available/getchinabuddy
  sudo ln -sf /etc/nginx/sites-available/getchinabuddy /etc/nginx/sites-enabled/getchinabuddy
  rm /tmp/getchinabuddy-nginx

  sudo nginx -t && sudo systemctl reload nginx

  info "Nginx 配置完成!"

  # SSL 证书
  if command -v certbot >/dev/null 2>&1 && [ -n "$DOMAIN" ]; then
    info "申请 SSL 证书..."
    sudo certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email 2>/dev/null && \
      info "SSL 证书申请成功!" || \
      warn "SSL 证书申请失败，可稍后手动执行: sudo certbot --nginx -d $DOMAIN"
  fi
fi

# ============================================================
# 6. 完成提示
# ============================================================
echo ""
echo "========================================"
info "部署完成!"
echo "========================================"
echo ""

if [ -n "$DOMAIN" ]; then
  info "访问地址: https://$DOMAIN"
else
  info "访问地址: http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo '你的VPS-IP'):3000"
fi

echo ""
info "常用命令:"
if [ "$USE_DOCKER" = true ]; then
  echo "  查看日志:     cd $BLOG_DIR && docker compose logs -f"
  echo "  重启服务:     cd $BLOG_DIR && docker compose restart"
  echo "  更新部署:     cd $BLOG_DIR && git pull && docker compose up -d --build"
  echo "  停止服务:     cd $BLOG_DIR && docker compose down"
else
  echo "  查看日志:     pm2 logs getchinabuddy"
  echo "  重启服务:     pm2 restart getchinabuddy"
  echo "  更新部署:     cd $BLOG_DIR && git pull && npm run build && pm2 restart getchinabuddy"
  echo "  停止服务:     pm2 stop getchinabuddy"
fi

if [ "$SETUP_NGINX" = true ]; then
  echo ""
  info "Cloudflare CDN 加速配置 (可选):"
  echo "  1. 登录 Cloudflare Dashboard"
  echo "  2. 添加域名 $DOMAIN (如果尚未添加)"
  echo "  3. DNS 记录: $DOMAIN → VPS IP (A 记录, 开启代理/橙色云朵)"
  echo "  4. SSL/TLS 模式设为 'Full (Strict)'"
  echo "  5. 开启 'Always Use HTTPS'"
  echo "  6. 缓存规则: Page Rules → '$DOMAIN/static/*' → Cache Level: Cache Everything"
fi
