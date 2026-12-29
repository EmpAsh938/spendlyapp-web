import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/features", priority: 0.9 },
    { path: "/download", priority: 0.9 },
    { path: "/changelog", priority: 0.7 },
    { path: "/support", priority: 0.6 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.path === "/changelog" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
