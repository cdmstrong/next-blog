import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const R2_CUSTOM_DOMAIN = process.env.R2_CUSTOM_DOMAIN || "";
const CACHE_DIR = path.join(process.cwd(), "data", "image-cache");
const CACHE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

const ALLOWED_CONTENT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/avif",
]);

function ensureCacheDir(): void {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }
}

function getCachePath(url: string): string {
  const hash = crypto.createHash("sha256").update(url).digest("hex");
  return path.join(CACHE_DIR, hash);
}

function getCacheMetaPath(cachePath: string): string {
  return `${cachePath}.meta`;
}

interface CacheMeta {
  contentType: string;
  createdAt: number;
}

function readCache(cachePath: string): { body: Buffer; meta: CacheMeta } | null {
  try {
    if (!fs.existsSync(cachePath) || !fs.existsSync(getCacheMetaPath(cachePath))) {
      return null;
    }
    const body = fs.readFileSync(cachePath);
    const meta: CacheMeta = JSON.parse(fs.readFileSync(getCacheMetaPath(cachePath), "utf8"));
    // Expire after 7 days
    if (Date.now() - meta.createdAt > CACHE_MAX_AGE * 1000) {
      fs.unlinkSync(cachePath);
      fs.unlinkSync(getCacheMetaPath(cachePath));
      return null;
    }
    return { body, meta };
  } catch {
    return null;
  }
}

function writeCache(cachePath: string, body: Buffer, contentType: string): void {
  try {
    ensureCacheDir();
    fs.writeFileSync(cachePath, body);
    const meta: CacheMeta = { contentType, createdAt: Date.now() };
    fs.writeFileSync(getCacheMetaPath(cachePath), JSON.stringify(meta));
  } catch {
    // Cache write failure is non-fatal
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  // Only proxy R2 custom domain URLs
  if (R2_CUSTOM_DOMAIN && !url.startsWith(`https://${R2_CUSTOM_DOMAIN}/`)) {
    return NextResponse.json({ error: "Only R2 domain URLs are allowed" }, { status: 403 });
  }

  // Basic URL validation
  if (!url.startsWith("https://")) {
    return NextResponse.json({ error: "Only HTTPS URLs are allowed" }, { status: 400 });
  }

  // Check disk cache first
  const cachePath = getCachePath(url);
  const cached = readCache(cachePath);
  if (cached) {
    return new NextResponse(new Uint8Array(cached.body), {
      status: 200,
      headers: {
        "Content-Type": cached.meta.contentType,
        "Cache-Control": `public, max-age=${CACHE_MAX_AGE}`,
        "X-Cache": "HIT",
      },
    });
  }

  // Fetch from R2
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return NextResponse.json(
        { error: `Upstream error: ${response.status}` },
        { status: 502 }
      );
    }

    const contentType = response.headers.get("content-type") || "application/octet-stream";
    if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
      return NextResponse.json(
        { error: `Unsupported content type: ${contentType}` },
        { status: 415 }
      );
    }

    const body = Buffer.from(await response.arrayBuffer());

    // Write to disk cache
    writeCache(cachePath, body, contentType);

    return new NextResponse(new Uint8Array(body), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": `public, max-age=${CACHE_MAX_AGE}`,
        "X-Cache": "MISS",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Proxy fetch failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
