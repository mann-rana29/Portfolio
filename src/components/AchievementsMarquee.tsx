import React from "react";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/portfolioData";

function AchievementCard({ item }: { item: AchievementItem }) {
  const cardContent = (
    <div className="highlight-card-outer">
      <div className="highlight-card-frame" />
      <div className="highlight-card">
        <div className="highlight-media">
          {item.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={item.image}
              alt={item.title}
              draggable={false}
              className={
                item.imageFit === "contain"
                  ? "highlight-img highlight-img-contain"
                  : "highlight-img highlight-img-cover"
              }
            />
          ) : (
            <div className="highlight-blueprint-placeholder">
              <span className="highlight-placeholder-badge">{item.badge}</span>
              <span className="highlight-placeholder-sub">{item.subtitle}</span>
            </div>
          )}
        </div>

        <div className="highlight-dashed-divider" />

        <div className="highlight-body">
          <div className="highlight-meta">
            <span className="highlight-badge">{item.badge}</span>
            {item.link && (
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                className="highlight-arrow"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            )}
          </div>
          <p className="highlight-title">{item.title}</p>
        </div>
      </div>
    </div>
  );

  if (item.link) {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="highlight-link"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}

export function AchievementsMarquee() {
  const items = [...ACHIEVEMENTS, ...ACHIEVEMENTS];

  return (
    <div className="highlights-marquee-wrap">
      <div className="highlights-fade-left" />
      <div className="highlights-fade-right" />
      <div className="highlights-track">
        {items.map((item, idx) => (
          <AchievementCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}
