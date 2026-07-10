"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload, File as FileIcon, X, Check } from "lucide-react";

export default function EditResourcePage() {
  const params = useParams();
  const id = params.id as string;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [existingFile, setExistingFile] = useState<{
    fileName: string;
    size: string;
    r2Key: string;
  } | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newUploadInfo, setNewUploadInfo] = useState<{
    key: string;
    fileName: string;
    size: string;
  } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchResource() {
      try {
        const res = await fetch(`/api/resources/${id}`);
        if (!res.ok) throw new Error("资源不存在");
        const data = await res.json();
        setFormData({
          title: data.title || "",
          description: data.description || "",
          category: data.category || "",
          date: data.date || new Date().toISOString().split("T")[0],
          tags: (data.tags || []).join(", "),
        });
        if (data.r2Key) {
          setExistingFile({
            fileName: data.fileName || "未知文件",
            size: data.size || "",
            r2Key: data.r2Key,
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "加载失败");
      } finally {
        setLoading(false);
      }
    }
    fetchResource();
  }, [id]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setNewFile(selectedFile);
    setUploading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("file", selectedFile);

      const res = await fetch("/api/resources/upload", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "上传失败");
      }

      const data = await res.json();
      setNewUploadInfo({
        key: data.key,
        fileName: data.fileName,
        size: data.size,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "上传失败");
      setNewFile(null);
    } finally {
      setUploading(false);
    }
  };

  const removeNewFile = () => {
    setNewFile(null);
    setNewUploadInfo(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const tags = formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const body: Record<string, unknown> = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        date: formData.date,
        tags,
      };

      if (newUploadInfo) {
        body.r2Key = newUploadInfo.key;
        body.fileName = newUploadInfo.fileName;
        body.size = newUploadInfo.size;
      } else if (existingFile) {
        body.size = existingFile.size;
      }

      const res = await fetch(`/api/resources/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "保存失败");
      }

      setSuccess(true);
      setTimeout(() => {
        window.location.href = "/admin/resources";
      }, 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-500 focus:border-transparent outline-none transition-colors";

  if (loading) {
    return (
      <div className="p-6 lg:p-8 pt-20 lg:pt-8">
        <div className="text-zinc-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/admin/resources"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回
          </Link>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            编辑资源
          </h1>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-600 dark:text-green-400 text-sm">
            资源更新成功！正在跳转...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              资源文件
            </label>

            {existingFile && !newFile && (
              <div className="flex items-center gap-3 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 mb-3">
                <FileIcon className="h-8 w-8 text-zinc-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {existingFile.fileName}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <Check className="h-3 w-3 text-green-500" />
                    {existingFile.size} - 当前文件
                  </p>
                </div>
              </div>
            )}

            {!newFile ? (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-zinc-400" />
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {uploading
                      ? "上传中..."
                      : existingFile
                      ? "点击替换文件"
                      : "点击选择文件"}
                  </span>
                </div>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  disabled={uploading}
                />
              </label>
            ) : (
              <div className="flex items-center gap-3 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                <FileIcon className="h-8 w-8 text-zinc-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {newFile.name}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {newUploadInfo ? `${newUploadInfo.size} - 已上传` : "上传中..."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={removeNewFile}
                  className="p-1 text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              资源名称
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className={inputClass}
              placeholder="输入资源名称"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                分类
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className={inputClass}
                placeholder="例如: 文档、工具、代码"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                发布日期
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              标签（用逗号分隔）
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) =>
                setFormData({ ...formData, tags: e.target.value })
              }
              className={inputClass}
              placeholder="例如: React, 前端, 工具"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              描述
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className={inputClass}
              rows={5}
              placeholder="资源的详细描述"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg font-medium hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors disabled:opacity-50"
            >
              {saving ? "保存中..." : "保存修改"}
            </button>
            <Link
              href="/admin/resources"
              className="px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              取消
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
