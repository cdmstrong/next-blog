"use client";

import { useState, useEffect } from "react";
import { Shield, Key, AlertCircle, CheckCircle2, Plus, Trash2, Copy, ExternalLink } from "lucide-react";

interface ApiKeyDisplay {
  key: string;
  name: string;
  createdAt: number;
  lastUsedAt?: number;
}

export default function AdminSettingsPage() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [apiKeys, setApiKeys] = useState<ApiKeyDisplay[]>([]);
  const [newKeyName, setNewKeyName] = useState("");
  const [creatingKey, setCreatingKey] = useState(false);
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchApiKeys = async () => {
    try {
      const res = await fetch("/api/admin/api-keys");
      if (res.ok) {
        const data = await res.json();
        setApiKeys(data);
      }
    } catch {}
  };

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "两次输入的新密码不一致" });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "新密码至少需要6个字符" });
      return;
    }

    if (oldPassword === newPassword) {
      setMessage({ type: "error", text: "新密码不能与旧密码相同" });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setMessage({ type: "success", text: "密码修改成功！所有设备已自动退出，请使用新密码重新登录。" });
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => {
          window.location.href = "/admin/login/";
        }, 2000);
      } else {
        setMessage({ type: "error", text: data.error || "修改失败" });
      }
    } catch {
      setMessage({ type: "error", text: "网络错误，请重试" });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateKey = async () => {
    if (!newKeyName.trim()) return;
    setCreatingKey(true);
    setCreatedKey(null);
    try {
      const res = await fetch("/api/admin/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newKeyName }),
      });
      const data = await res.json();
      if (res.ok) {
        setCreatedKey(data.key);
        setNewKeyName("");
        fetchApiKeys();
      } else {
        setMessage({ type: "error", text: data.error || "创建失败" });
      }
    } catch {
      setMessage({ type: "error", text: "网络错误" });
    } finally {
      setCreatingKey(false);
    }
  };

  const handleDeleteKey = async (key: string) => {
    try {
      const res = await fetch(`/api/admin/api-keys?key=${encodeURIComponent(key)}`, { method: "DELETE" });
      if (res.ok) {
        fetchApiKeys();
      }
    } catch {}
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      document.execCommand("copy");
    });
  };

  const formatDate = (ts: number) => new Date(ts).toLocaleString("zh-CN");

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
          <Shield className="h-6 w-6" />
          系统设置
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          管理后台安全设置与 API 密钥
        </p>
      </div>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-start gap-3 text-sm ${
            message.type === "success"
              ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
              : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 mb-6">
          <Key className="h-5 w-5" />
          修改密码
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="oldPassword" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">当前密码</label>
            <input
              type="password" id="oldPassword" value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-500 focus:border-transparent outline-none transition-colors"
              placeholder="请输入当前密码" required disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">新密码</label>
            <input
              type="password" id="newPassword" value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-500 focus:border-transparent outline-none transition-colors"
              placeholder="至少6个字符" required minLength={6} disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">确认新密码</label>
            <input
              type="password" id="confirmPassword" value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-500 focus:border-transparent outline-none transition-colors"
              placeholder="再次输入新密码" required minLength={6} disabled={loading}
            />
          </div>
          <div className="pt-2">
            <button
              type="submit" disabled={loading || !oldPassword || !newPassword || !confirmPassword}
              className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg font-medium hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "修改中..." : "修改密码"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Key className="h-5 w-5" />
            API 密钥
          </h2>
          <a
            href="/api-docs"
            target="_blank"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            API 文档
          </a>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          使用 API 密钥可以通过 HTTP 请求直接调用后台接口，无需浏览器登录。
          请求时在 Header 中添加 <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-mono">X-API-Key: bk_xxx</code>
        </p>

        {createdKey && (
          <div className="mb-4 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-2">
              ✅ 密钥创建成功！请立即复制，此密钥仅显示一次：
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 px-3 py-2 bg-white dark:bg-zinc-900 rounded text-sm font-mono text-zinc-900 dark:text-zinc-100 break-all select-all">
                {createdKey}
              </code>
              <button
                onClick={() => handleCopy(createdKey)}
                className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                title="复制"
              >
                <Copy className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              </button>
            </div>
            {copied && <p className="text-xs text-green-600 dark:text-green-400 mt-1">已复制到剪贴板</p>}
          </div>
        )}

        <div className="flex gap-2 mb-4">
          <input
            type="text" value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            placeholder="输入密钥名称，如：CI/CD 发布"
            className="flex-1 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-500 focus:border-transparent outline-none text-sm"
          />
          <button
            onClick={handleCreateKey} disabled={creatingKey || !newKeyName.trim()}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" />
            {creatingKey ? "创建中..." : "创建"}
          </button>
        </div>

        {apiKeys.length === 0 ? (
          <p className="text-sm text-zinc-400 dark:text-zinc-500 text-center py-4">
            暂无 API 密钥，创建一个即可开始使用
          </p>
        ) : (
          <div className="space-y-2">
            {apiKeys.map((apiKey) => (
              <div
                key={apiKey.key}
                className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{apiKey.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">{apiKey.key}</p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">
                    创建于 {formatDate(apiKey.createdAt)}
                    {apiKey.lastUsedAt && ` · 最近使用 ${formatDate(apiKey.lastUsedAt)}`}
                  </p>
                </div>
                <button
                  onClick={() => { if (confirm("确认删除此密钥？删除后使用此密钥的请求将被拒绝。")) handleDeleteKey(apiKey.key); }}
                  className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors ml-2"
                  title="删除"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">安全提示</h3>
        <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
          <li className="flex items-start gap-2"><span className="text-zinc-400 dark:text-zinc-500">•</span>修改密码后，所有设备将自动退出登录</li>
          <li className="flex items-start gap-2"><span className="text-zinc-400 dark:text-zinc-500">•</span>密码至少需要6个字符，建议使用字母+数字+符号组合</li>
          <li className="flex items-start gap-2"><span className="text-zinc-400 dark:text-zinc-500">•</span>API 密钥等同于管理员权限，请妥善保管</li>
          <li className="flex items-start gap-2"><span className="text-zinc-400 dark:text-zinc-500">•</span>密钥泄露时请立即删除并重新创建</li>
        </ul>
      </div>
    </div>
  );
}
