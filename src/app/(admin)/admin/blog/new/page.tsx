"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";
import MarkdownEditor from "@/components/MarkdownEditor";
import PublishModal from "@/components/PublishModal";

export default function NewBlogPostPage() {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePublish = async (meta: {
    title: string;
    author: string;
    excerpt: string;
    tags: string[];
    date: string;
  }) => {
    setPublishing(true);
    setError(null);

    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...meta,
          content,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "发布失败");
      }

      setShowModal(false);
      router.push("/admin/blog");
    } catch (err) {
      setError(err instanceof Error ? err.message : "发布失败");
    } finally {
      setPublishing(false);
    }
  };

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
            onClick={() => {
              if (!content.trim()) {
                setError("请先输入文章内容");
                return;
              }
              setError(null);
              setShowModal(true);
            }}
            disabled={!content.trim()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-lg font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
            发布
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
        loading={publishing}
      />
    </div>
  );
}
