"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

interface ViewTrackerProps {
  slug: string;
}

function getVisitorId(): string {
  const KEY = "blog_visitor_id";
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
  }
  return id;
}

function hasRecordedToday(key: string): boolean {
  const today = new Date().toISOString().split("T")[0];
  const stored = localStorage.getItem(key);
  if (stored === today) return true;
  localStorage.setItem(key, today);
  return false;
}

export function ViewTracker({ slug }: ViewTrackerProps) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const visitorId = getVisitorId();

    // Record page view (once per visitor per article per day)
    const pageKey = `blog_pv_${slug}_${visitorId}`;
    if (!hasRecordedToday(pageKey)) {
      fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "page_view", slug }),
      }).catch(() => {});
    }

    // Record site visit (once per visitor per day)
    const visitKey = `blog_sv_${visitorId}`;
    if (!hasRecordedToday(visitKey)) {
      fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "site_visit" }),
      }).catch(() => {});
    }

    // Fetch current view count
    fetch(`/api/stats?slug=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.views === "number") {
          setViews(data.views);
        }
      })
      .catch(() => {});
  }, [slug]);

  if (views === null) return null;

  return (
    <span className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
      <Eye className="h-3.5 w-3.5" />
      <span>{views} 次阅读</span>
    </span>
  );
}
