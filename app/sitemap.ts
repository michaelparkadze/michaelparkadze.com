import type { MetadataRoute } from "next";
import { getNotes } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await getNotes();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/notes`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/cv`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/consulting`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const noteRoutes: MetadataRoute.Sitemap = notes.map((note) => ({
    url: `${site.url}/notes/${note.slug}`,
    lastModified: new Date(note.updated ?? note.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...noteRoutes];
}
