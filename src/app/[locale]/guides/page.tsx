import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/guides";
import { BlogPageClient } from "@/components/BlogPageClient";
import { isLocale, SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = t(locale as Locale, "guideslist.title");
  const desc = t(locale as Locale, "guideslist.subtitle");
  return {
    title,
    description: desc,
    alternates: { canonical: `${SITE_URL}/${locale}/guides` },
  };
}

export default async function LocalizedGuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const posts = getAllPosts();
  const tags = getAllTags();
  return <BlogPageClient posts={posts} tags={tags} locale={locale} />;
}
