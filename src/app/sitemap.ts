import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/portfolioData";
import { getAllBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const posts = getAllBlogPosts();

  const staticRoutes = ["", "/projects", "/blog", "/gallery", "/resume"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
    })
  );

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...blogRoutes];
}
