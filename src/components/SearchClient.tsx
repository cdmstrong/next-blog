"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Search, X, Factory, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

interface SearchResult {
  type: "service" | "article";
  slug: string;
  title: string;
  excerpt: string;
  date?: string;
  url: string;
}

export function SearchClient({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&locale=${locale}`);
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
      performSearch(q);
    }
  }, [searchParams, performSearch]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    const timer = setTimeout(() => {
      performSearch(query);
      router.replace(`/${locale}/search?q=${encodeURIComponent(query)}`, { scroll: false });
    }, 300);
    return () => clearTimeout(timer);
  }, [query, performSearch, router, locale]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setSearched(false);
    inputRef.current?.focus();
    router.replace(`/${locale}/search`, { scroll: false });
  };

  const services = results.filter((r) => r.type === "service");
  const articles = results.filter((r) => r.type === "article");

  return (
    <div>
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(locale, "search.placeholder")}
          className="w-full pl-12 pr-12 py-3.5 text-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-100"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            aria-label={t(locale, "search.clear")}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-r-transparent" />
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">{t(locale, "search.loading")}</p>
        </div>
      )}

      {!loading && searched && (
        <>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            {results.length === 0
              ? `${t(locale, "search.noResults")} "${query}"`
              : `${results.length} ${t(locale, "search.results")} "${query}"`}
          </p>

          {services.length > 0 && (
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
                <Factory className="h-5 w-5 text-blue-600" />{t(locale, "search.services")}
              </h2>
              <div className="space-y-4">
                {services.map((r) => (
                  <Link key={`service-${r.slug}`} href={r.url} className="block group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-blue-300 dark:hover:border-blue-800 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{r.title}</h3>
                      <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {articles.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />{t(locale, "search.articles")}
              </h2>
              <div className="space-y-4">
                {articles.map((r) => (
                  <Link key={`article-${r.slug}`} href={r.url} className="block group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-blue-300 dark:hover:border-blue-800 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{r.title}</h3>
                      <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{r.excerpt}</p>
                    {r.date && <p className="text-xs text-zinc-400 mt-2">{r.date}</p>}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {!loading && !searched && (
        <div className="text-center py-16">
          <Search className="h-16 w-16 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-500 dark:text-zinc-400 text-lg">{t(locale, "search.initial")}</p>
          <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-2">{t(locale, "search.hint")}</p>
        </div>
      )}
    </div>
  );
}
