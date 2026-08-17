import type { Metadata } from "next";
import { getAllResources, getAllCategories } from "@/lib/resources";
import { ResourcesPageClient } from "@/components/ResourcesPageClient";

export const revalidate = 300; // ISR: revalidate every 5 minutes

export const metadata: Metadata = {
  title: "开发资源下载",
  description: "精选开发工具、代码模板、技术文档等实用资源免费下载",
  alternates: { canonical: "https://blog.dgkjchen.top/resources" },
  openGraph: {
    title: "开发资源下载 | 东哥科技博客",
    description: "精选开发工具、代码模板、技术文档等实用资源免费下载",
    url: "https://blog.dgkjchen.top/resources",
    type: "website",
  },
};

export default function ResourcesPage() {
  const resources = getAllResources();
  const categories = getAllCategories();

  return <ResourcesPageClient resources={resources} categories={categories} />;
}
