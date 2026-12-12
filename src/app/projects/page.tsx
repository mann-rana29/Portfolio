import type { Metadata } from "next";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectShowcaseGrid } from "@/components/ProjectShowcaseGrid";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import { PROJECTS } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Mann Rana's software engineering and AI projects.",
};

export default function ProjectsPage() {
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
              my <em>Projects</em>.
            </h1>
          </div>
        </div>
      </section>

      <section
        id="projects-content"
        style={{
          borderTop: "1px solid var(--border)",
          paddingBottom: "56px",
          paddingTop: "40px",
          maxWidth: "720px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          width: "100%",
        }}
      >
        <ProjectShowcaseGrid items={PROJECTS} />
      </section>
    </PortfolioShell>
  );
}
