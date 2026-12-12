import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuestbookComments } from "@/components/GuestbookComments";
import { MermaidRenderer } from "@/components/MermaidRenderer";
import { PortfolioShell } from "@/components/PortfolioShell";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <PortfolioShell showResumeButton={false}>
      {post.image && (
        <div
          className="reveal visible reveal-delay-2"
          style={{
            width: "100%",
            maxWidth: "720px",
            height: "320px",
            margin: "24px auto 16px auto",
            borderRadius: "12px",
            overflow: "hidden",
            padding: "0 24px",
            boxSizing: "border-box",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "12px",
              display: "block",
            }}
          />
        </div>
      )}

      <article id="post-content" className="markdown-body reveal visible">
        <div style={{ marginBottom: "40px" }}>
          <Link href="/blog" className="btn-sm" style={{ display: "inline-flex" }}>
            ← Back to Blog
          </Link>
        </div>

        <h1>{post.title}</h1>
        <div
          style={{
            color: "var(--accent-green)",
            fontFamily: "var(--font-mono)",
            marginTop: "-16px",
            marginBottom: "40px",
            fontSize: "0.85rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {post.date}
        </div>

        <div dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.hasMermaid && <MermaidRenderer />}
      </article>

      <GuestbookComments pageId={`post-${post.slug}`} />
    </PortfolioShell>
  );
}
