"use client";

import { useState, useMemo } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { Download } from "lucide-react";
import { Resource } from "@/types";

interface ResourcesPageClientProps {
  resources: Resource[];
  categories: string[];
}

export function ResourcesPageClient({ resources, categories }: ResourcesPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredResources = useMemo(() => {
    if (!selectedCategory) return resources;
    return resources.filter((r) => r.category === selectedCategory);
  }, [resources, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <Download className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            资源下载
          </h1>
        </div>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          精选的技术文档、代码示例、设计模板等实用资源，免费下载使用
        </p>
      </div>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
        {filteredResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-20">
          <p className="text-zinc-500 dark:text-zinc-400">
            {selectedCategory ? "该分类下暂无资源" : "暂无资源，敬请期待..."}
          </p>
        </div>
      )}
    </div>
  );
}
