import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { requireAuth } from "@/lib/auth";

const postsDirectory = path.join(process.cwd(), "src", "content", "guides");

function ensurePostsDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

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

export async function GET() {
  ensurePostsDirectory();
  const fileNames = fs.readdirSync(postsDirectory).filter(
    (f) => f.endsWith(".mdx") || f.endsWith(".md")
  );

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx?$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    return {
      slug,
      title: data.title || "Untitled",
      date: data.date || new Date().toISOString().split("T")[0],
      excerpt: data.excerpt || content.slice(0, 200).replace(/#/g, "").trim(),
      content,
      tags: data.tags || [],
      author: data.author || "Anonymous",
    };
  });

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const authError = requireAuth(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { title, excerpt, content, tags, author, date } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "标题和内容不能为空" },
        { status: 400 }
      );
    }

    ensurePostsDirectory();

    const slug = slugify(title);
    const filePath = path.join(postsDirectory, `${slug}.mdx`);

    if (fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "同名文章已存在" },
        { status: 409 }
      );
    }

    const frontmatter = matter.stringify(content, {
      title,
      date: date || new Date().toISOString().split("T")[0],
      excerpt: excerpt || "",
      tags: tags || [],
      author: author || "Anonymous",
    });

    fs.writeFileSync(filePath, frontmatter, "utf8");

    revalidatePath("/", "layout");

    return NextResponse.json({ slug, success: true }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
