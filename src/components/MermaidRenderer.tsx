"use client";

import { useEffect } from "react";

export function MermaidRenderer() {
  useEffect(() => {
    let active = true;

    async function renderDiagrams() {
      const elements = document.querySelectorAll<HTMLElement>(".mermaid");
      if (elements.length === 0) return;

      const mermaid = (await import("mermaid")).default;
      if (!active) return;

      const currentTheme =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "neutral"
          : "dark";

      mermaid.initialize({
        startOnLoad: false,
        theme: currentTheme,
      });

      for (const el of elements) {
        const source = el.getAttribute("data-mermaid-src") || el.textContent || "";
        if (!el.getAttribute("data-mermaid-src")) {
          el.setAttribute("data-mermaid-src", source);
        }
        el.removeAttribute("data-processed");
        el.innerHTML = source;
      }

      await mermaid.run({ nodes: Array.from(elements) });
    }

    void renderDiagrams();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-theme") {
          void renderDiagrams();
          break;
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return null;
}
