import type { Metadata } from "next";
import { getPostBySlug } from "@/lib/guides";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { rehypePrettyCodeOptions, mdxComponents, mdxRemarkPlugins } from "@/lib/mdx";
import { CodeBlockEnhancer } from "@/components/CodeBlockEnhancer";
import { ViewTracker } from "@/components/ViewTracker";
import { SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

const ALL_LOCALES = ["en", "ja", "ko", "es"] as const;

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const rawSlug = (await params).slug;
  const slug = decodeURIComponent(rawSlug);
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  const desc = post.excerpt || post.content.slice(0, 160).replace(/#/g, "").trim();
  return {
    title: post.title,
    description: desc,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: {
      canonical: `${SITE_URL}/${locale}/guides/${slug}`,
      languages: Object.fromEntries(ALL_LOCALES.map((l) => [l, `${SITE_URL}/${l}/guides/${slug}`])),
    },
    openGraph: {
      title: `${post.title} | ChinaBuddy`,
      description: desc,
      url: `${SITE_URL}/${locale}/guides/${slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function LocalizedBlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug: rawSlug } = await params;
  const locale = rawLocale as Locale;
  const slug = decodeURIComponent(rawSlug);
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "ChinaBuddy", url: SITE_URL },
    url: `${SITE_URL}/${locale}/guides/${slug}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/${locale}/guides/${slug}` },
    keywords: post.tags.join(", "),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href={`/${locale}/guides`} className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 group">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        {t(locale, "post.back")}
      </Link>

      <header className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 leading-snug tracking-tight">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          <span>{t(locale, "post.by")} <strong className="text-zinc-700 dark:text-zinc-300">{post.author}</strong></span>
          <span className="text-zinc-300 dark:text-zinc-600">·</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
          <span className="text-zinc-300 dark:text-zinc-600">·</span>
          <ViewTracker slug={slug} />
        </div>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {post.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                <Tag className="h-3 w-3" />{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="prose max-w-none">
        <CodeBlockEnhancer />
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: mdxRemarkPlugins,
              rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions]],
            },
          }}
        />
      </div>

      <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <Link href={`/${locale}/guides`} className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          {t(locale, "post.back")}
        </Link>
      </footer>
    </article>
  );
}
