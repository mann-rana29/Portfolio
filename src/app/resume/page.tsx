import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Resume",
  description: "Mann Rana's Resume",
};

export default function ResumePage() {
  return (
    <div style={{ height: "100vh", width: "100%", overflow: "hidden", backgroundColor: "#0c0a09" }}>
      <iframe
        src={SITE_CONFIG.resumeEmbedUrl}
        title="Resume - Mann's Portfolio"
        allow="autoplay"
        style={{ width: "100%", height: "100%", border: "none" }}
      />
    </div>
  );
}
