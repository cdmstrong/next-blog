import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { deleteFromR2, isR2Configured } from "@/lib/r2";
import { requireAuth } from "@/lib/auth";

const postsDirectory = path.join(process.cwd(), "src", "content", "guides");

function slugify(title: string): string {
  const datePrefix = new Date().toISOString().split("T")[0];
  const cleaned = title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
  const base = cleaned || `post-${datePrefix}`;
  return `${datePrefix}-${base}`;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return NextResponse.json({
      slug,
      title: data.title || "Untitled",
      date: data.date || new Date().toISOString().split("T")[0],
      excerpt: data.excerpt || "",
      content,
      tags: data.tags || [],
      author: data.author || "Anonymous",
    });
  } catch {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const { slug: rawSlug } = await params;
    const oldSlug = decodeURIComponent(rawSlug);
    const body = await request.json();
    const { title, excerpt, content, tags, author, date } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "标题和内容不能为空" },
        { status: 400 }
      );
    }

    const oldPath = path.join(postsDirectory, `${oldSlug}.mdx`);
    if (!fs.existsSync(oldPath)) {
      return NextResponse.json({ error: "文章不存在" }, { status: 404 });
    }

    // Diff: find images removed during edit, delete from R2
    if (isR2Configured()) {
      const oldContent = matter(fs.readFileSync(oldPath, "utf8")).content;
      const oldKeys = new Set(extractR2ImageKeys(oldContent));
      const newKeys = new Set(extractR2ImageKeys(content));
      const removedKeys = [...oldKeys].filter((k) => !newKeys.has(k));
      if (removedKeys.length > 0) {
        await Promise.allSettled(removedKeys.map((key) => deleteFromR2(key)));
      }
    }

    const newSlug = slugify(title);
    const newPath = path.join(postsDirectory, `${newSlug}.mdx`);

    const frontmatter = matter.stringify(content, {
      title,
      date: date || new Date().toISOString().split("T")[0],
      excerpt: excerpt || "",
      tags: tags || [],
      author: author || "Anonymous",
    });

    fs.writeFileSync(newPath, frontmatter, "utf8");

    if (oldSlug !== newSlug && fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }

    revalidatePath("/", "layout");

    return NextResponse.json({ slug: newSlug, success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const { slug: rawSlug } = await params;
    const slug = decodeURIComponent(rawSlug);
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);

    if (!fs.existsSync(fullPath)) {
      return NextResponse.json({ error: "文章不存在" }, { status: 404 });
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { content } = matter(fileContents);

    if (isR2Configured()) {
      const r2Keys = extractR2ImageKeys(content);
      await Promise.allSettled(
        r2Keys.map((key) => deleteFromR2(key))
      );
    }

    fs.unlinkSync(fullPath);

    revalidatePath("/", "layout");

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function extractR2ImageKeys(content: string): string[] {
  const customDomain = process.env.R2_CUSTOM_DOMAIN || "";
  const bucketDomain = `${process.env.R2_BUCKET_NAME}.${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;

  const keys = new Set<string>();
  const imgRegex = /!\[.*?\]\((.*?)\)/g;
  let match: RegExpExecArray | null;

  while ((match = imgRegex.exec(content)) !== null) {
    const url = match[1];
    if (customDomain && url.includes(customDomain)) {
      const key = url.split(customDomain + "/")[1]?.split(/[?#]/)[0];
      if (key) keys.add(key);
    } else if (url.includes(bucketDomain)) {
      const key = url.split(bucketDomain + "/")[1]?.split(/[?#]/)[0];
      if (key) keys.add(key);
    }
  }

  return Array.from(keys);
}
