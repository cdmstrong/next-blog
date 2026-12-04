import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: string;
}

const postsDirectory = path.join(process.cwd(), "src", "content", "guides");

function stripLeadingH1(content: string): string {
  return content.replace(/^#\s+.+\n*/m, "");
}

/** Fix MDX-incompatible syntax that parses as JSX:
 *  1. `## #1 · title` → `## 1 · title` (#1 parses as <1>)
 *  2. Bare `<` in text → `&lt;` (<1ms parses as JSX element)
 *  3. Slash-prefixed words in headings → escape (heading `/last30days` problematic)
 */
function sanitizeMdxContent(content: string): string {
  // Convert Markdown autolinks to explicit links before MDX parses them as JSX.
  let sanitized = content.replace(/<(https?:\/\/[^>\n]+)>/g, "[$1]($1)");

  // Fix heading-level `#digit` patterns: `## #1 ·` → `## 1 ·`
  sanitized = sanitized.replace(/^(#{1,6})\s+#(\d+)/gm, "$1 $2");

  // Escape bare `<` that aren't part of valid HTML tags or MDX components
  // Matches `<` followed by a digit or `/` (JSX-like but invalid), or `<` not followed by a letter/!
  sanitized = sanitized.replace(/<(?=[0-9/]|(?![a-zA-Z!]))/g, "&lt;");

  return sanitized;
}

function prepareContent(content: string): string {
  return sanitizeMdxContent(stripLeadingH1(content));
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx?$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "Untitled",
        date: data.date || new Date().toISOString().split("T")[0],
        excerpt: data.excerpt || content.slice(0, 200).replace(/#/g, "").trim(),
        content: prepareContent(content),
        tags: data.tags || [],
        author: data.author || "Anonymous",
      };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || "Untitled",
      date: data.date || new Date().toISOString().split("T")[0],
      excerpt: data.excerpt || content.slice(0, 200).replace(/#/g, "").trim(),
      content: prepareContent(content),
      tags: data.tags || [],
      author: data.author || "Anonymous",
    };
  } catch {
    return null;
  }
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}
