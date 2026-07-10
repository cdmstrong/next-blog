import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "管理后台 - 东哥科技博客",
  description: "博客管理后台",
};

export default function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      {children}
    </div>
  );
}
