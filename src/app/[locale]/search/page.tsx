import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/SearchClient";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{t(locale, "search.title")}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">{t(locale, "search.subtitle")}</p>
      <Suspense fallback={<div className="text-center py-12 text-zinc-500">{t(locale, "search.loading")}</div>}>
        <SearchClient locale={locale} />
      </Suspense>
    </div>
  );
}
