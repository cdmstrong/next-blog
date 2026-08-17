import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { BlogPageClient } from "@/components/BlogPageClient";

export const revalidate = 300; // ISR: revalidate every 5 minutes

export const metadata: Metadata = {
  title: "技术博客",
  description: "AI技术、前端开发、编程技巧等原创技术文章分享",
  alternates: { canonical: "https://blog.dgkjchen.top/blog" },
  openGraph: {
    title: "技术博客 | 东哥科技博客",
    description: "AI技术、前端开发、编程技巧等原创技术文章分享",
    url: "https://blog.dgkjchen.top/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return <BlogPageClient posts={posts} tags={tags} />;
}
