import { NextRequest, NextResponse } from "next/server";
import { getAllPosts } from "@/lib/guides";
import { services } from "@/lib/services";
import { LOCALES, isLocale, type Locale } from "@/lib/site";

/**
 * GET /api/search?q=<query>&locale=<locale>
 * Searches services (all 4 languages) and blog posts.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q")?.trim();
  const rawLocale = searchParams.get("locale") || "en";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";

  if (!query) {
    return NextResponse.json({ error: "Missing search query. Use ?q=<query>" }, { status: 400 });
  }

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  const scoreText = (text: string) => {
    const lower = text.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (lower === term) score += 10;
      else if (lower.includes(term)) score += 5;
    }
    return score;
  };

  const serviceResults = services
    .map((service) => {
      let score = 0;
      score += scoreText(service.title[locale]) * 3;
      score += scoreText(service.excerpt[locale]) * 2;
      score += scoreText(service.description[locale]);
      for (const l of LOCALES) {
        score += scoreText(service.title[l]) * 2;
        score += service.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase())) ? 8 : 0;
      }
      for (const item of service.includes) score += scoreText(item[locale]);
      return {
        type: "service" as const,
        slug: service.slug,
        title: service.title[locale],
        excerpt: service.excerpt[locale],
        url: `/${locale}/services/${service.slug}`,
        score,
      };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  const postResults = getAllPosts()
    .map((post) => {
      let score = 0;
      score += scoreText(post.title) * 3;
      score += scoreText(post.excerpt) * 2;
      score += scoreText(post.content);
      for (const tag of post.tags) score += scoreText(tag) * 2;
      return {
        type: "article" as const,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        date: post.date,
        url: `/${locale}/guides/${post.slug}`,
        score,
      };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  const results = [...serviceResults, ...postResults].sort((a, b) => b.score - a.score);

  return NextResponse.json({
    query,
    locale,
    results: results.map(({ score: _score, ...rest }) => rest),
    count: results.length,
    services: serviceResults.length,
    articles: postResults.length,
  });
}
