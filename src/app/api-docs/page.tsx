import { BookOpen } from "lucide-react";

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 my-3">
      <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
        <span>{title}</span>
      </div>
      <pre className="bg-zinc-50 dark:bg-zinc-900 p-4 overflow-x-auto text-sm font-mono text-zinc-800 dark:text-zinc-200 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function MethodBadge({ method }: { method: string }) {
  const colors: Record<string, string> = {
    GET: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    POST: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    PUT: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    DELETE: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-bold ${colors[method] || "bg-zinc-100 text-zinc-700"}`}>
      {method}
    </span>
  );
}

function Endpoint({ method, path, desc, auth, params, body, response, example }: {
  method: string;
  path: string;
  desc: string;
  auth?: boolean;
  params?: { name: string; type: string; desc: string }[];
  body?: { name: string; type: string; required?: boolean; desc: string }[];
  response?: string;
  example?: string;
}) {
  return (
    <div className="border border-zinc-200 dark:border-zinc-700 rounded-xl p-5 mb-4">
      <div className="flex items-center gap-3 mb-2">
        <MethodBadge method={method} />
        <code className="text-sm font-mono text-zinc-900 dark:text-zinc-100">{path}</code>
        {auth && <span className="text-xs px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded">需要认证</span>}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">{desc}</p>

      {params && params.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">路径参数</p>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-zinc-500 dark:text-zinc-400"><th className="py-1 pr-4">名称</th><th className="py-1 pr-4">类型</th><th className="py-1">说明</th></tr></thead>
            <tbody>{params.map((p) => (<tr key={p.name}><td className="py-1 pr-4 font-mono text-zinc-800 dark:text-zinc-200">{p.name}</td><td className="py-1 pr-4 text-zinc-500">{p.type}</td><td className="py-1 text-zinc-600 dark:text-zinc-400">{p.desc}</td></tr>))}</tbody>
          </table>
        </div>
      )}

      {body && body.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">请求体 (JSON)</p>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-zinc-500 dark:text-zinc-400"><th className="py-1 pr-4">字段</th><th className="py-1 pr-4">类型</th><th className="py-1 pr-4">必填</th><th className="py-1">说明</th></tr></thead>
            <tbody>{body.map((b) => (<tr key={b.name}><td className="py-1 pr-4 font-mono text-zinc-800 dark:text-zinc-200">{b.name}</td><td className="py-1 pr-4 text-zinc-500">{b.type}</td><td className="py-1 pr-4">{b.required ? "✅" : "—"}</td><td className="py-1 text-zinc-600 dark:text-zinc-400">{b.desc}</td></tr>))}</tbody>
          </table>
        </div>
      )}

      {response && <CodeBlock title="响应示例" code={response} />}
      {example && <CodeBlock title="curl 示例" code={example} />}
    </div>
  );
}

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
            <BookOpen className="h-8 w-8" />
            API 接口文档
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-3 text-lg">
            通过 API 接口管理博客文章、资源和文件上传
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-5 mb-8">
          <h2 className="text-base font-semibold text-blue-800 dark:text-blue-300 mb-2">🔐 认证方式</h2>
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
            所有写入接口（POST / PUT / DELETE）需要认证。支持两种方式：
          </p>
          <div className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
            <p><strong>方式一：API Key</strong> — 在请求头添加 <code className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/50 rounded font-mono text-xs">X-API-Key: bk_xxx</code></p>
            <p><strong>方式二：Session Cookie</strong> — 通过 <code className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/50 rounded font-mono text-xs">/api/admin/login</code> 登录获取 Cookie</p>
          </div>
          <p className="text-xs text-blue-600 dark:text-blue-500 mt-3">
            API Key 可在后台 <code className="px-1 py-0.5 bg-blue-100 dark:bg-blue-900/50 rounded font-mono">/admin/settings</code> 页面创建和管理
          </p>
        </div>

        <div className="mb-4">
          <CodeBlock
            title="通用请求头"
            code={`# 使用 API Key（推荐用于脚本/CI）
curl -H "X-API-Key: bk_your_api_key_here" https://getchinabuddy.com/api/blog

# 使用 Session Cookie（登录后获取）
curl -c cookies.txt -X POST https://getchinabuddy.com/api/admin/login \\
  -H "Content-Type: application/json" \\
  -d '{"password":"your_password"}'
# 后续请求带上 cookie
curl -b cookies.txt https://getchinabuddy.com/api/blog`}
          />
        </div>

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          认证接口
        </h2>

        <Endpoint
          method="POST" path="/api/admin/login" desc="管理员登录，获取 Session Cookie"
          body={[
            { name: "password", type: "string", required: true, desc: "管理员密码" },
          ]}
          response={`{ "success": true }`}
          example={`curl -X POST https://getchinabuddy.com/api/admin/login \\
  -H "Content-Type: application/json" \\
  -c cookies.txt \\
  -d '{"password":"your_password"}'`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          博客接口
        </h2>

        <Endpoint
          method="GET" path="/api/blog" desc="获取所有博客文章列表"
          response={`[
  {
    "slug": "nextjs-15-features",
    "title": "Next.js 15 新特性",
    "date": "2026-07-01",
    "excerpt": "探索 Next.js 15 带来的革命性变化...",
    "tags": ["Next.js", "React"],
    "author": "Admin",
    "content": "# Next.js 15 新特性\\n\\n探索..."
  }
]`}
          example={`curl https://getchinabuddy.com/api/blog`}
        />

        <Endpoint
          method="POST" path="/api/blog" desc="创建新博客文章" auth
          body={[
            { name: "title", type: "string", required: true, desc: "文章标题" },
            { name: "content", type: "string", required: true, desc: "文章内容（Markdown）" },
            { name: "excerpt", type: "string", desc: "文章摘要" },
            { name: "author", type: "string", desc: "作者，默认 Anonymous" },
            { name: "tags", type: "string[]", desc: "标签数组" },
            { name: "date", type: "string", desc: "日期，默认今天" },
          ]}
          response={`{ "slug": "2026-07-05-my-new-post", "success": true }`}
          example={`curl -X POST https://getchinabuddy.com/api/blog \\
  -H "X-API-Key: bk_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "我的新文章",
    "content": "# Hello World\\n\\n这是文章内容",
    "excerpt": "文章摘要",
    "author": "Admin",
    "tags": ["技术", "教程"]
  }'`}
        />

        <Endpoint
          method="GET" path="/api/blog/{slug}" desc="获取单个博客文章"
          params={[{ name: "slug", type: "string", desc: "文章 slug" }]}
          response={`{
  "slug": "nextjs-15-features",
  "title": "Next.js 15 新特性",
  "date": "2026-07-01",
  "excerpt": "...",
  "content": "# Next.js 15 新特性\\n\\n...",
  "tags": ["Next.js", "React"],
  "author": "Admin"
}`}
          example={`curl https://getchinabuddy.com/api/blog/nextjs-15-features`}
        />

        <Endpoint
          method="PUT" path="/api/blog/{slug}" desc="更新博客文章" auth
          params={[{ name: "slug", type: "string", desc: "原始文章 slug" }]}
          body={[
            { name: "title", type: "string", required: true, desc: "文章标题" },
            { name: "content", type: "string", required: true, desc: "文章内容（Markdown）" },
            { name: "excerpt", type: "string", desc: "文章摘要" },
            { name: "author", type: "string", desc: "作者" },
            { name: "tags", type: "string[]", desc: "标签数组" },
            { name: "date", type: "string", desc: "日期" },
          ]}
          response={`{ "slug": "2026-07-05-updated-title", "success": true }`}
          example={`curl -X PUT https://getchinabuddy.com/api/blog/nextjs-15-features \\
  -H "X-API-Key: bk_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "更新后的标题",
    "content": "# 更新内容\\n\\n新内容",
    "tags": ["Next.js", "React", "更新"]
  }'`}
        />

        <Endpoint
          method="DELETE" path="/api/blog/{slug}" desc="删除博客文章（同时删除 R2 中的图片）" auth
          params={[{ name: "slug", type: "string", desc: "文章 slug" }]}
          response={`{ "success": true }`}
          example={`curl -X DELETE https://getchinabuddy.com/api/blog/nextjs-15-features \\
  -H "X-API-Key: bk_your_key"`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          博客图片接口
        </h2>

        <Endpoint
          method="POST" path="/api/blog/upload-image" desc="上传博客图片到 R2（公开可访问）" auth
          body={[
            { name: "file", type: "File", required: true, desc: "图片文件（JPEG/PNG/GIF/WebP/SVG/BMP/AVIF，最大 10MB）" },
          ]}
          response={`{
  "url": "https://assets.getchinabuddy.com/guides/1751xxxx-image.png",
  "key": "blog/1751xxxx-image.png",
  "fileName": "image.png",
  "size": 102400
}`}
          example={`curl -X POST https://getchinabuddy.com/api/blog/upload-image \\
  -H "X-API-Key: bk_your_key" \\
  -F "file=@/path/to/image.png"`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          资源接口
        </h2>

        <Endpoint
          method="GET" path="/api/resources" desc="获取所有资源列表"
          response={`[
  {
    "id": "1751xxxx",
    "title": "Vue 3 开发手册",
    "description": "Vue 3 Composition API 完整指南",
    "category": "文档",
    "size": "5.2 MB",
    "r2Key": "resources/1751xxxx-handbook.pdf",
    "fileName": "handbook.pdf",
    "date": "2026-07-01",
    "tags": ["Vue", "前端"]
  }
]`}
          example={`curl https://getchinabuddy.com/api/resources`}
        />

        <Endpoint
          method="POST" path="/api/resources/upload" desc="上传资源文件到 R2（需先上传文件获取 key，再创建资源）" auth
          body={[
            { name: "file", type: "File", required: true, desc: "资源文件" },
          ]}
          response={`{ "key": "resources/1751xxxx-file.pdf", "fileName": "file.pdf", "size": "3.5 MB" }`}
          example={`curl -X POST https://getchinabuddy.com/api/resources/upload \\
  -H "X-API-Key: bk_your_key" \\
  -F "file=@/path/to/file.pdf"`}
        />

        <Endpoint
          method="POST" path="/api/resources" desc="创建新资源（需先上传文件获取 r2Key）" auth
          body={[
            { name: "title", type: "string", required: true, desc: "资源名称" },
            { name: "description", type: "string", required: true, desc: "资源描述" },
            { name: "category", type: "string", required: true, desc: "分类（代码/工具/文档/模板）" },
            { name: "r2Key", type: "string", required: true, desc: "R2 对象 key（上传接口返回）" },
            { name: "fileName", type: "string", desc: "原始文件名" },
            { name: "size", type: "string", desc: "文件大小（如 3.5 MB）" },
            { name: "tags", type: "string[]", desc: "标签数组" },
            { name: "date", type: "string", desc: "日期，默认今天" },
          ]}
          response={`{ "id": "1751xxxx", "title": "...", ... }`}
          example={`# Step 1: 上传文件
UPLOAD_RESULT=$(curl -s -X POST https://getchinabuddy.com/api/resources/upload \\
  -H "X-API-Key: bk_your_key" \\
  -F "file=@/path/to/file.pdf")

R2_KEY=$(echo $UPLOAD_RESULT | jq -r '.key')
FILE_NAME=$(echo $UPLOAD_RESULT | jq -r '.fileName')
FILE_SIZE=$(echo $UPLOAD_RESULT | jq -r '.size')

# Step 2: 创建资源
curl -X POST https://getchinabuddy.com/api/resources \\
  -H "X-API-Key: bk_your_key" \\
  -H "Content-Type: application/json" \\
  -d "{
    \\"title\\": \\"开发手册\\",
    \\"description\\": \\"完整开发指南\\",
    \\"category\\": \\"文档\\",
    \\"r2Key\\": \\"$R2_KEY\\",
    \\"fileName\\": \\"$FILE_NAME\\",
    \\"size\\": \\"$FILE_SIZE\\",
    \\"tags\\": [\\"教程\\"]
  }"`}
        />

        <Endpoint
          method="GET" path="/api/resources/{id}" desc="获取单个资源"
          params={[{ name: "id", type: "string", desc: "资源 ID" }]}
          response={`{ "id": "1751xxxx", "title": "...", ... }`}
          example={`curl https://getchinabuddy.com/api/resources/1751xxxx`}
        />

        <Endpoint
          method="PUT" path="/api/resources/{id}" desc="更新资源" auth
          params={[{ name: "id", type: "string", desc: "资源 ID" }]}
          body={[
            { name: "title", type: "string", desc: "资源名称" },
            { name: "description", type: "string", desc: "资源描述" },
            { name: "category", type: "string", desc: "分类" },
            { name: "r2Key", type: "string", desc: "R2 对象 key" },
            { name: "fileName", type: "string", desc: "原始文件名" },
            { name: "size", type: "string", desc: "文件大小" },
            { name: "tags", type: "string[]", desc: "标签数组" },
          ]}
          response={`{ "id": "1751xxxx", "title": "更新后名称", ... }`}
          example={`curl -X PUT https://getchinabuddy.com/api/resources/1751xxxx \\
  -H "X-API-Key: bk_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"title": "更新后的名称"}'`}
        />

        <Endpoint
          method="DELETE" path="/api/resources/{id}" desc="删除资源（同时删除 R2 文件）" auth
          params={[{ name: "id", type: "string", desc: "资源 ID" }]}
          response={`{ "success": true }`}
          example={`curl -X DELETE https://getchinabuddy.com/api/resources/1751xxxx \\
  -H "X-API-Key: bk_your_key"`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          资源下载接口
        </h2>

        <Endpoint
          method="GET" path="/api/resources/{id}/download" desc="下载资源文件"
          params={[{ name: "id", type: "string", desc: "资源 ID" }]}
          response={`非图片：302 重定向到 R2 presigned URL（24小时有效）
图片：200 直接返回文件流（Content-Disposition: attachment）`}
          example={`# 下载到本地文件
curl -L -o file.pdf https://getchinabuddy.com/api/resources/1751xxxx/download`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          API 密钥管理接口
        </h2>

        <Endpoint
          method="GET" path="/api/admin/api-keys" desc="列出所有 API 密钥（key 脱敏）" auth
          response={`[
  {
    "key": "bk_a1b2...wxyz",
    "name": "CI/CD 发布",
    "createdAt": 1751xxxx000,
    "lastUsedAt": 1751xxxx000
  }
]`}
          example={`curl https://getchinabuddy.com/api/admin/api-keys \\
  -H "X-API-Key: bk_your_key"`}
        />

        <Endpoint
          method="POST" path="/api/admin/api-keys" desc="创建新 API 密钥" auth
          body={[
            { name: "name", type: "string", required: true, desc: "密钥名称" },
          ]}
          response={`{ "key": "bk_a1b2c3d4e5f6...", "name": "CI/CD 发布", "createdAt": 1751xxxx000 }`}
          example={`curl -X POST https://getchinabuddy.com/api/admin/api-keys \\
  -H "X-API-Key: bk_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"name": "CI/CD 发布"}'`}
        />

        <Endpoint
          method="DELETE" path="/api/admin/api-keys?key={key}" desc="删除 API 密钥" auth
          params={[{ name: "key", type: "string", desc: "完整的 API 密钥" }]}
          response={`{ "success": true }`}
          example={`curl -X DELETE "https://getchinabuddy.com/api/admin/api-keys?key=bk_a1b2c3d4e5f6..." \\
  -H "X-API-Key: bk_your_key"`}
        />

        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-10 mb-4 pb-2 border-b border-zinc-200 dark:border-zinc-800">
          错误响应格式
        </h2>

        <CodeBlock
          title="错误响应"
          code={`// 400 - 请求参数错误
{ "error": "标题和内容不能为空" }

// 401 - 未认证
{ "error": "未授权访问，请提供有效的 Session Cookie 或 API Key" }

// 404 - 资源不存在
{ "error": "文章不存在" }

// 409 - 冲突
{ "error": "同名文章已存在" }

// 500 - 服务器错误
{ "error": "Internal server error" }`}
        />

        <div className="mt-10 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">💡 完整发布流程示例</h3>
          <CodeBlock
            title="发布一篇带图片的博客文章"
            code={`#!/bin/bash
API_KEY="bk_your_api_key_here"
BASE_URL="https://getchinabuddy.com"

# 1. 上传图片
IMG_RESULT=$(curl -s -X POST "$BASE_URL/api/blog/upload-image" \\
  -H "X-API-Key: $API_KEY" \\
  -F "file=@./screenshot.png")
IMG_URL=$(echo $IMG_RESULT | jq -r '.url')

# 2. 创建文章（引用上传的图片）
curl -s -X POST "$BASE_URL/api/blog" \\
  -H "X-API-Key: $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d "{
    \\"title\\": \\"我的技术分享\\",
    \\"content\\": \\"# 我的技术分享\\n\\n![截图]($IMG_URL)\\n\\n正文内容...\\",
    \\"excerpt\\": \\"一篇关于技术的分享\\",
    \\"author\\": \\"Admin\\",
    \\"tags\\": [\\"技术\\", \\"分享\\"]
  }"`}
          />

          <CodeBlock
            title="发布一个可下载的资源"
            code={`#!/bin/bash
API_KEY="bk_your_api_key_here"
BASE_URL="https://getchinabuddy.com"

# 1. 上传文件
UPLOAD=$(curl -s -X POST "$BASE_URL/api/resources/upload" \\
  -H "X-API-Key: $API_KEY" \\
  -F "file=@./handbook.pdf")
R2_KEY=$(echo $UPLOAD | jq -r '.key')
FILE_NAME=$(echo $UPLOAD | jq -r '.fileName')
FILE_SIZE=$(echo $UPLOAD | jq -r '.size')

# 2. 创建资源
curl -s -X POST "$BASE_URL/api/resources" \\
  -H "X-API-Key: $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d "{
    \\"title\\": \\"开发手册\\",
    \\"description\\": \\"完整开发指南 PDF\\",
    \\"category\\": \\"文档\\",
    \\"r2Key\\": \\"$R2_KEY\\",
    \\"fileName\\": \\"$FILE_NAME\\",
    \\"size\\": \\"$FILE_SIZE\\",
    \\"tags\\": [\\"PDF\\", \\"教程\\"]
  }"`}
          />
        </div>
      </div>
    </div>
  );
}
