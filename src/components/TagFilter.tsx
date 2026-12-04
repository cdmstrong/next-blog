"use client";

import { Tag as TagIcon, X } from "lucide-react";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

interface TagFilterProps {
  tags: string[];
  selected: string | null;
  onSelect: (tag: string | null) => void;
  locale: Locale;
}

export function TagFilter({ tags, selected, onSelect, locale }: TagFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 mr-2">
        <TagIcon className="h-4 w-4" />
        <span>{t(locale, "guides.filter")}</span>
      </div>
      <button
        onClick={() => onSelect(null)}
        className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
          selected === null
            ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
        }`}
      >
        {t(locale, "guides.all")}
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(tag === selected ? null : tag)}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
            selected === tag
              ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
          }`}
        >
          {tag}
          {selected === tag && <X className="h-3 w-3" />}
        </button>
      ))}
    </div>
  );
}
