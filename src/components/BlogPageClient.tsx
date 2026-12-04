"use client";

import { useState, useMemo } from "react";
import { BlogCard } from "@/components/BlogCard";
import { TagFilter } from "@/components/TagFilter";
import { BlogPost } from "@/lib/guides";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

interface BlogPageClientProps {
  posts: BlogPost[];
  tags: string[];
  locale: Locale;
}

export function BlogPageClient({ posts, tags, locale }: BlogPageClientProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          {t(locale, "guideslist.title")}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          {t(locale, "guideslist.subtitle")}
        </p>
      </div>

      <TagFilter tags={tags} selected={selectedTag} onSelect={setSelectedTag} locale={locale} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
        {filteredPosts.map((post) => (
          <BlogCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500 dark:text-zinc-400">
            {t(locale, "guideslist.noPosts")}
          </p>
        </div>
      )}
    </div>
  );
}
