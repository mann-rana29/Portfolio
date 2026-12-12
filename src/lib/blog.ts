import fs from "node:fs";
import path from "node:path";
import fm from "front-matter";
import { marked } from "marked";

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  image?: string;
  tags: string[];
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
  hasMermaid: boolean;
}

interface FrontMatterAttrs {
  title?: string;
  date?: string;
  description?: string;
  image?: string;
  tags?: string[];
}

const BLOG_POSTS_DIR = path.join(process.cwd(), "blog-posts");

function normalizeAssetImage(rawImage?: string): string | undefined {
  if (!rawImage) return undefined;
  if (rawImage.startsWith("http://") || rawImage.startsWith("https://")) {
    return rawImage;
  }
  const cleaned = rawImage.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "").replace(/^\//, "");
  return `/${cleaned}`;
}

function inferTags(slug: string, title: string): string[] {
  const combined = `${slug} ${title}`.toLowerCase();
  if (combined.includes("redis") || combined.includes("kafka")) {
    return ["Redis", "Kafka", "System Design"];
  }
  if (combined.includes("chokho")) {
    return ["Spring Boot", "FastAPI", "Architecture"];
  }
  return ["Engineering"];
}

function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 210));
  return `${minutes} min read`;
}

/**
 * Reads and parses all markdown posts from `blog-posts/` sorted newest first.
 */
export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_POSTS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(BLOG_POSTS_DIR).filter((file) => file.endsWith(".md"));

  const posts: BlogPostMeta[] = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_POSTS_DIR, file), "utf8");
    const parsed = fm<FrontMatterAttrs>(raw);
    const title = parsed.attributes.title || slug;

    return {
      slug,
      title,
      date: parsed.attributes.date || "2026-01-01",
      description: parsed.attributes.description || "",
      image: normalizeAssetImage(parsed.attributes.image),
      tags: Array.isArray(parsed.attributes.tags)
        ? parsed.attributes.tags
        : inferTags(slug, title),
      readingTime: estimateReadingTime(parsed.body),
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Loads and renders a single markdown blog post by slug, converting mermaid fences
 * into `.mermaid` blocks for client-side diagram rendering.
 */
export function getBlogPostBySlug(slug: string): BlogPost | null {
  const safeSlug = path.basename(slug);
  const filePath = path.join(BLOG_POSTS_DIR, `${safeSlug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = fm<FrontMatterAttrs>(raw);
  const title = parsed.attributes.title || safeSlug;

  let html = marked.parse(parsed.body, { async: false }) as string;

  // Preserve mermaid code fences as <div class="mermaid">...</div> with unescaped <br/>
  html = html.replace(
    /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
    (_, code: string) => `<div class="mermaid">${code}</div>`
  );

  // Rewrite relative ../assets/ references in markdown body to root-relative /assets/
  html = html.replace(/src="(?:\.\.\/|\.\/)?assets\//g, 'src="/assets/');
  html = html.replace(/href="(?:\.\.\/|\.\/)?assets\//g, 'href="/assets/');

  return {
    slug: safeSlug,
    title,
    date: parsed.attributes.date || "2026-01-01",
    description: parsed.attributes.description || "",
    image: normalizeAssetImage(parsed.attributes.image),
    tags: Array.isArray(parsed.attributes.tags)
      ? parsed.attributes.tags
      : inferTags(safeSlug, title),
    readingTime: estimateReadingTime(parsed.body),
    html,
    hasMermaid: html.includes('<div class="mermaid">'),
  };
}
