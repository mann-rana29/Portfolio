import Link from "next/link";
import { AchievementsMarquee } from "@/components/AchievementsMarquee";
import { PhotoStack } from "@/components/PhotoStack";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectShowcaseGrid } from "@/components/ProjectShowcaseGrid";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import {
  EXPERIENCES,
  PROJECTS,
  SITE_CONFIG,
  TECH_STACK,
} from "@/data/portfolioData";
import { getAllBlogPosts } from "@/lib/blog";

export default function HomePage() {
  const posts = getAllBlogPosts();
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <PortfolioShell showResumeButton>
      <ScrollRevealObserver />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <h1 className="reveal visible reveal-delay-1">
              hi, I&apos;m <em>Mann</em>.
            </h1>
            <p className="hero-sub reveal visible reveal-delay-2">
              Software Engineer building autonomous <br /> AI agents, workflows &amp; robust backends.
            </p>
            <div className="hero-actions reveal visible reveal-delay-3">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lg btn-fill"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lg btn-fill"
              >
                LinkedIn
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="contact-send-btn">
                <div className="svg-wrapper-1">
                  <div className="svg-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path
                        fill="currentColor"
                        d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                      />
                    </svg>
                  </div>
                </div>
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Photo Stack */}
          <div className="hero-image-area reveal visible reveal-delay-2">
            <PhotoStack />
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience">
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
          Experience
        </div>

        <div className="exp-list reveal visible">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company} className="exp-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={exp.logo} alt={exp.company} className="exp-logo" />
              <div className="exp-content">
                <div className="exp-company">{exp.company}</div>
                <div className="exp-header">
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-date">{exp.dates}</div>
                </div>
                <div className="exp-desc-wrapper">
                  <div className="exp-desc">{exp.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section id="stack">
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          Tech Stack
        </div>

        <div className="tech-grid reveal visible">
          {TECH_STACK.map((skill) => {
            const src = skill.iconSrc || `https://skillicons.dev/icons?i=${skill.icon}`;
            return (
              <div
                key={skill.name}
                className="tech-icon-wrapper"
                data-tooltip={skill.name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={skill.name} width={48} height={48} />
              </div>
            );
          })}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects">
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          Major Projects
        </div>

        <ProjectShowcaseGrid items={featuredProjects} />

        <Link
          href="/projects"
          className="explore-btn reveal visible"
          style={{ borderRadius: "4px", marginTop: "24px" }}
        >
          View More Projects
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </section>

      {/* ── RECOGNITION & ACHIEVEMENTS ── */}
      <section id="achievements">
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
          </svg>
          Recognition &amp; Achievements
        </div>

        <div className="reveal visible">
          <AchievementsMarquee />
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      <section
        id="blog-preview"
        style={{ padding: "35px 20px", maxWidth: "720px", margin: "0 auto", width: "100%" }}
      >
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          Recent Writings
        </div>

        <div className="explore-blog-list reveal visible">
          {posts.map((post) => {
            const thumb =
              post.slug === "redis-kafka"
                ? "/assets/images/redis-kafka/redis-kafka-logos.png"
                : post.image || "/assets/images/profile_logo.png";

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="explore-blog-item"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb} alt={post.title} />
                <div className="explore-blog-info">
                  <h4>{post.title}</h4>
                  <span>{post.date}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <Link href="/blog" className="explore-btn reveal visible">
          Read More Blogs
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </section>

      {/* ── GITHUB CONTRIBUTIONS ── */}
      <section id="github-graph" style={{ padding: "56px 20px 0" }}>
        <div className="section-label reveal visible">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
          GitHub Contributions
        </div>

        <div
          className="reveal visible"
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            marginBottom: "40px",
            overflowX: "auto",
            paddingBottom: "10px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="gh-graph-dark"
            src={`https://ghchart.rshah.org/19a5ff/${SITE_CONFIG.handle}`}
            style={{
              width: "100%",
              maxWidth: "720px",
              height: "auto",
              minWidth: "500px",
              filter: "invert(1) hue-rotate(180deg) brightness(1.2)",
            }}
            alt="GitHub Contributions Grid Dark"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="gh-graph-light"
            src={`https://ghchart.rshah.org/19a5ff/${SITE_CONFIG.handle}`}
            style={{
              width: "100%",
              maxWidth: "720px",
              height: "auto",
              minWidth: "500px",
            }}
            alt="GitHub Contributions Grid Light"
          />
        </div>
      </section>
    </PortfolioShell>
  );
}
