import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Read the latest software engineering articles and logs by Mann Rana.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <PortfolioShell showResumeButton={false}>
      <ScrollRevealObserver />

      <section className="hero" style={{ paddingBottom: "24px", borderBottom: "none" }}>
        <div className="hero-inner">
          <div
            className="hero-content"
            style={{
              textAlign: "center",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <h1 className="reveal visible reveal-delay-1">
              my <em>Blog</em>.
            </h1>
          </div>
        </div>
      </section>

      <section id="blog-content" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="blog-list">
          {posts.map((post, i) => {
            const delays = ["", " reveal-delay-1", " reveal-delay-2", " reveal-delay-3"];
            const delayClass = delays[i % 4];
            const imgUrl =
              post.image ||
              "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60";

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`blog-row reveal visible${delayClass}`}
              >
                <div className="blog-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgUrl} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-content">
                  <div className="blog-title">{post.title}</div>
                  <div className="blog-desc">{post.description}</div>
                  <div className="blog-date">{post.date}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </PortfolioShell>
  );
}
