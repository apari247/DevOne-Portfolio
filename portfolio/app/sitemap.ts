import type { MetadataRoute } from "next";
import { projects, blogPosts } from "@/lib/data";

const base = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/projects", "/skills", "/experience", "/blog", "/services", "/contact"].map(
    (p) => ({
      url: `${base}${p}`,
      lastModified: new Date(),
    })
  );
  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
  }));
  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));
  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
