"use client";

import React, { useEffect, useState } from "react";
import type { ProjectItem } from "@/data/portfolioData";

interface ProjectShowcaseGridProps {
  items: ProjectItem[];
}

export function ProjectShowcaseGrid({ items }: ProjectShowcaseGridProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <>
      <div className="projects-grid">
        {items.map((project, idx) => {
          const delayClass =
            idx === 1 ? " reveal-delay-1" : idx === 2 ? " reveal-delay-2" : "";

          return (
            <div key={project.id} className={`project-card reveal${delayClass}`}>
              <div
                className="project-showcase"
                onClick={() => setActiveVideo(project.videoModalSrc)}
              >
                <div className="mockup-browser">
                  <div className="mockup-browser-header">
                    <div className="mockup-browser-dot red" />
                    <div className="mockup-browser-dot yellow" />
                    <div className="mockup-browser-dot green" />
                  </div>
                  <div className="mockup-browser-content">
                    <video autoPlay loop muted playsInline>
                      <source src={project.videoPreviewSrc} type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>

              <div className="project-name">{project.name}</div>
              <div className="project-desc">{project.description}</div>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-proj"
                >
                  <svg
                    width="11"
                    height="11"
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
                  Code
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-proj demo"
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="10 8 16 12 10 16 10 8" />
                    </svg>
                    Live
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {activeVideo && (
        <div className="lightbox" onClick={() => setActiveVideo(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveVideo(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <video
              controls
              autoPlay
              playsInline
              style={{ maxWidth: "100%", maxHeight: "85vh", borderRadius: "8px" }}
            >
              <source src={activeVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </>
  );
}
