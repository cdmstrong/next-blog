import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "data", "stats.db");

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (_db) return _db;

  // Ensure data directory exists
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  _db = new Database(DB_PATH);

  // Enable WAL mode for better concurrent read performance
  _db.pragma("journal_mode = WAL");

  // Create tables if they don't exist
  _db.exec(`
    CREATE TABLE IF NOT EXISTS page_views (
      slug TEXT NOT NULL,
      date TEXT NOT NULL,
      views INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (slug, date)
    );

    CREATE TABLE IF NOT EXISTS site_stats (
      date TEXT NOT NULL PRIMARY KEY,
      visitors INTEGER NOT NULL DEFAULT 0,
      page_views INTEGER NOT NULL DEFAULT 0
    );
  `);

  // Create indexes for common queries
  _db.exec(`
    CREATE INDEX IF NOT EXISTS idx_page_views_slug ON page_views(slug);
    CREATE INDEX IF NOT EXISTS idx_page_views_date ON page_views(date);
    CREATE INDEX IF NOT EXISTS idx_site_stats_date ON site_stats(date);
  `);

  return _db;
}

/** Record a page view for a blog post */
export function recordPageView(slug: string): void {
  const db = getDb();
  const today = new Date().toISOString().split("T")[0];

  const upsertPageView = db.prepare(`
    INSERT INTO page_views (slug, date, views)
    VALUES (?, ?, 1)
    ON CONFLICT(slug, date) DO UPDATE SET views = views + 1
  `);

  const upsertSiteStats = db.prepare(`
    INSERT INTO site_stats (date, visitors, page_views)
    VALUES (?, 1, 1)
    ON CONFLICT(date) DO UPDATE SET page_views = page_views + 1
  `);

  const transaction = db.transaction(() => {
    upsertPageView.run(slug, today);
    upsertSiteStats.run(today);
  });

  transaction();
}

/** Record a site visit (unique visitor per day, tracked client-side) */
export function recordSiteVisit(): void {
  const db = getDb();
  const today = new Date().toISOString().split("T")[0];

  // Only increment visitors, not page_views (that's for article reads)
  db.prepare(`
    INSERT INTO site_stats (date, visitors, page_views)
    VALUES (?, 1, 0)
    ON CONFLICT(date) DO UPDATE SET visitors = visitors + 1
  `).run(today);
}

export interface ArticleStats {
  slug: string;
  totalViews: number;
}

export interface DailyStats {
  date: string;
  visitors: number;
  pageViews: number;
}

export interface StatsSummary {
  totalViews: number;
  totalVisitors: number;
  todayViews: number;
  todayVisitors: number;
  topArticles: ArticleStats[];
  dailyStats: DailyStats[];
}

/** Get comprehensive stats for admin dashboard */
export function getStatsSummary(days: number = 30): StatsSummary {
  const db = getDb();
  const today = new Date().toISOString().split("T")[0];

  // Total views across all articles
  const totalViewsResult = db
    .prepare("SELECT COALESCE(SUM(views), 0) as total FROM page_views")
    .get() as { total: number };

  // Total visitors
  const totalVisitorsResult = db
    .prepare("SELECT COALESCE(SUM(visitors), 0) as total FROM site_stats")
    .get() as { total: number };

  // Today's stats
  const todayStatsResult = db
    .prepare(
      "SELECT COALESCE(visitors, 0) as visitors, COALESCE(page_views, 0) as pageViews FROM site_stats WHERE date = ?"
    )
    .get(today) as { visitors: number; pageViews: number } | undefined;

  // Today's article views
  const todayArticleViewsResult = db
    .prepare("SELECT COALESCE(SUM(views), 0) as total FROM page_views WHERE date = ?")
    .get(today) as { total: number };

  // Top articles by total views
  const topArticles = db
    .prepare(
      "SELECT slug, SUM(views) as totalViews FROM page_views GROUP BY slug ORDER BY totalViews DESC LIMIT 20"
    )
    .all() as ArticleStats[];

  // Daily stats for last N days
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  const startDateStr = startDate.toISOString().split("T")[0];

  const dailyStats = db
    .prepare(
      "SELECT date, visitors, page_views as pageViews FROM site_stats WHERE date >= ? ORDER BY date DESC"
    )
    .all(startDateStr) as DailyStats[];

  return {
    totalViews: totalViewsResult.total,
    totalVisitors: totalVisitorsResult.total,
    todayViews: (todayStatsResult?.pageViews ?? 0) + todayArticleViewsResult.total,
    todayVisitors: todayStatsResult?.visitors ?? 0,
    topArticles,
    dailyStats,
  };
}

/** Get view count for a specific article */
export function getArticleViews(slug: string): number {
  const db = getDb();
  const result = db
    .prepare("SELECT COALESCE(SUM(views), 0) as total FROM page_views WHERE slug = ?")
    .get(slug) as { total: number };
  return result.total;
}

/** Get view counts for multiple articles */
export function getArticleViewsBatch(slugs: string[]): Map<string, number> {
  const db = getDb();
  const result = new Map<string, number>();

  if (slugs.length === 0) return result;

  const placeholders = slugs.map(() => "?").join(",");
  const rows = db
    .prepare(`SELECT slug, SUM(views) as totalViews FROM page_views WHERE slug IN (${placeholders}) GROUP BY slug`)
    .all(...slugs) as ArticleStats[];

  for (const row of rows) {
    result.set(row.slug, row.totalViews);
  }

  // Fill in zeros for slugs with no views
  for (const slug of slugs) {
    if (!result.has(slug)) {
      result.set(slug, 0);
    }
  }

  return result;
}
