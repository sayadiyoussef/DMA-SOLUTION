import { MetadataRoute } from "next";
import { site } from "@/content/site";
import { modules } from "@/content/modules";
import { secteurs } from "@/content/secteurs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url;

  const staticRoutes = [
    "/fr",
    "/fr/dma-solutions",
    "/fr/modules",
    "/fr/secteurs",
    "/fr/ressources",
    "/fr/contact",
  ].map((path) => ({
    url: base + path,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const moduleRoutes = modules.map((m) => ({
    url: base + `/fr/modules/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const secteurRoutes = secteurs.map((s) => ({
    url: base + `/fr/secteurs/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...moduleRoutes, ...secteurRoutes];
}
