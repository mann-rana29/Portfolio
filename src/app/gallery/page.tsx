"use client";

import React, { useEffect, useState } from "react";
import { PortfolioShell } from "@/components/PortfolioShell";

interface GalleryItem {
  id: string;
  url: string;
  thumbUrl: string;
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [error, setError] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
        } else if (data.error) {
          setError(data.error);
        }
      })
      .catch(() =>
        setError(
          'Failed to load gallery. Make sure "Resource list" is unchecked in Cloudinary Security Settings.'
        )
      );
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items.length, lightboxIdx]);

  return (
    <PortfolioShell showResumeButton={false}>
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
              my <em>Gallery</em>.
            </h1>
          </div>
        </div>
      </section>

      <section id="gallery-content" style={{ borderTop: "1px solid var(--border)" }}>
        {error ? (
          <p
            style={{
              textAlign: "center",
              color: "var(--text-dim)",
              padding: "40px",
            }}
          >
            {error}
          </p>
        ) : (
          <div className="masonry-gallery" id="dynamicGallery">
            {items.map((item, idx) => {
              const delays = ["", " reveal-delay-1", " reveal-delay-2", " reveal-delay-3"];
              const delayClass = delays[idx % 4];
              return (
                <div
                  key={item.id}
                  className={`gallery-item reveal visible${delayClass}`}
                  onClick={() => setLightboxIdx(idx)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.thumbUrl} alt="Gallery Photo" loading="lazy" />
                </div>
              );
            })}
          </div>
        )}
      </section>

      {lightboxIdx !== null && items[lightboxIdx] && (
        <div className="lightbox" onClick={() => setLightboxIdx(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
          >
            ✕
          </button>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lb-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
              }}
              aria-label="Previous"
            >
              ‹
            </button>
          )}

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={items[lightboxIdx].url} alt="Gallery Photo" />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox-nav lb-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % items.length);
              }}
              aria-label="Next"
            >
              ›
            </button>
          )}
        </div>
      )}
    </PortfolioShell>
  );
}
