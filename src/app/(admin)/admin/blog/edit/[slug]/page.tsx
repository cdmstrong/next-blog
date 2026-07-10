"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Send, Save } from "lucide-react";
import MarkdownEditor from "@/components/MarkdownEditor";
import PublishModal from "@/components/PublishModal";

export default function EditBlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const slug = decodeURIComponent(params.slug as string);

  const [content, setContent] = useState("");
  const [meta, setMeta] = useState<{
    title: string;
    author: string;
    excerpt: string;
    tags: string[];
    date: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`/api/blog/${slug}`);
        if (!res.ok) throw new Error("文章不存在");
        const data = await res.json();
        setContent(data.content || "");
        setMeta({
          title: data.title || "",
          author: data.author || "",
          excerpt: data.excerpt || "",
          tags: data.tags || [],
          date: data.date || new Date().toISOString().split("T")[0],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "加载失败");
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [slug]);

  const handleSave = async () => {
    if (!meta) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/blog/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...meta, content }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "保存失败");
      }
      const data = await res.json();
      if (data.slug !== slug) {
        router.replace(`/admin/blog/edit/${encodeURIComponent(data.slug)}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async (newMeta: {
    title: string;
    author: string;
    excerpt: string;
    tags: string[];
    date: string;
  }) => {
    setMeta(newMeta);
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/blog/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newMeta, content }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "保存失败");
      }
      setShowModal(false);
      router.push("/admin/blog");
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)] bg-zinc-900">
        <div className="text-zinc-400">加载中...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-700 bg-zinc-900 shrink-0">
        <button
          onClick={() => router.push("/admin/blog")}
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          返回
        </button>
        <div className="flex items-center gap-3">
          {error && (
            <span className="text-sm text-red-400">{error}</span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-600 text-zinc-300 text-sm rounded-lg font-medium hover:bg-zinc-800 transition-colors disabled:opacity-40"
          >
            <Save className="h-4 w-4" />
            {saving ? "保存中..." : "保存"}
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-lg font-medium transition-colors"
          >
            <Send className="h-4 w-4" />
            更新发布
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <MarkdownEditor value={content} onChange={setContent} />
      </div>

      <PublishModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onPublish={handlePublish}
        initialData={meta || undefined}
        loading={saving}
      />
    </div>
  );
}
