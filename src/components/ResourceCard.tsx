"use client";

import { Resource } from "@/types";
import { Download, Calendar, Tag, FileText } from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {resource.category}
          </span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {resource.size}
          </span>
        </div>

        <div className="flex items-start gap-3 mb-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
            <FileText className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">
            {resource.title}
          </h3>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 flex-1 mb-4">
          {resource.description}
        </p>

        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
          <Calendar className="h-3.5 w-3.5" />
          <time dateTime={resource.date}>{resource.date}</time>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {resource.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400"
            >
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>

        <a
          href={`/api/resources/${resource.id}/download`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors"
        >
          <Download className="h-4 w-4" />
          立即下载
        </a>
      </div>
    </article>
  );
}
