import { NextRequest, NextResponse } from "next/server";
import { recordPageView, recordSiteVisit, getStatsSummary, getArticleViews } from "@/lib/stats";
import { validateSession, getTokenFromCookie } from "@/lib/auth";

/** GET /api/stats — Retrieve stats
 *  Query params:
 *    ?summary=true       → Full admin dashboard summary (requires auth)
 *    ?slug=<slug>        → View count for a single article
 *    ?days=30            → Days of daily stats (default 30, with ?summary)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  // Single article view count (public, for display on blog post pages)
  const slug = searchParams.get("slug");
  if (slug) {
    const views = getArticleViews(slug);
    return NextResponse.json({ slug, views });
  }

  // Full stats summary (admin only — check session cookie or API key)
  const isSummary = searchParams.get("summary") === "true";
  if (isSummary) {
    // Verify admin session
    const cookieHeader = request.headers.get("cookie");
    const token = getTokenFromCookie(cookieHeader);
    if (!token || !validateSession(token)) {
      // Also try API key
      const apiKey = request.headers.get("X-API-Key");
      if (!apiKey) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const { validateApiKey } = await import("@/lib/auth");
      if (!validateApiKey(apiKey)) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const days = parseInt(searchParams.get("days") || "30", 10);
    const stats = getStatsSummary(days);
    return NextResponse.json(stats);
  }

  return NextResponse.json({ error: "Missing parameters. Use ?slug=<slug> or ?summary=true" }, { status: 400 });
}

/** POST /api/stats — Record a page view or site visit
 *  Body: { type: "page_view" | "site_visit", slug?: string }
 *  - page_view: requires slug field
 *  - site_visit: records a unique visitor
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, slug } = body;

    if (type === "page_view" && slug) {
      // Basic slug validation: only allow alphanumeric, hyphens, underscores
      if (!/^[a-zA-Z0-9\u4e00-\u9fff_-]+$/.test(slug)) {
        return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
      }
      recordPageView(slug);
      return NextResponse.json({ success: true, type: "page_view", slug });
    }

    if (type === "site_visit") {
      recordSiteVisit();
      return NextResponse.json({ success: true, type: "site_visit" });
    }

    return NextResponse.json({ error: "Invalid request. Use type=page_view with slug, or type=site_visit" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
