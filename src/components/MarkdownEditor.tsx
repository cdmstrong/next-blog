"use client";

import dynamic from "next/dynamic";
import { useState, useCallback } from "react";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  const [uploading, setUploading] = useState(false);

  const uploadAndInsert = useCallback(
    async (file: File) => {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/blog/upload-image", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "上传失败");

        const alt = file.name.replace(/\.[^/.]+$/, "");
        const markdown = `![${alt}](${data.url})`;
        onChange(value ? value + "\n" + markdown + "\n" : markdown + "\n");
      } catch (err) {
        console.error("Image upload failed:", err);
      } finally {
        setUploading(false);
      }
    },
    [value, onChange]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      const items = e.clipboardData.items;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith("image/")) {
          e.preventDefault();
          const file = item.getAsFile();
          if (file) uploadAndInsert(file);
          return;
        }
      }
    },
    [uploadAndInsert]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        e.preventDefault();
        uploadAndInsert(file);
      }
    },
    [uploadAndInsert]
  );

  return (
    <div
      onPaste={handlePaste}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="relative"
      data-color-mode="dark"
    >
      {uploading && (
        <div className="absolute top-2 right-2 z-50 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md animate-pulse">
          图片上传中...
        </div>
      )}
      <MDEditor
        value={value}
        onChange={(v) => onChange(v || "")}
        height="calc(100vh - 140px)"
        preview="live"
        hideToolbar={false}
        visibleDragbar={false}
      />
    </div>
  );
}
