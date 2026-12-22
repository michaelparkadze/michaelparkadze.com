import type { MetadataRoute } from "next";
import { getNotes, getPosts } from "@/lib/content";
import { cvVariantList } from "@/lib/cv";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, notes] = await Promise.all([getPosts(), getNotes()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/notes`, changeFrequency: "weekly", priority: 0.8 },
    ...cvVariantList.map((variant) => ({
      url: `${site.url}${variant.path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const entryRoutes: MetadataRoute.Sitemap = [
    ...posts.map((post) => ({ base: "/blog", entry: post })),
    ...notes.map((note) => ({ base: "/notes", entry: note })),
  ].map(({ base, entry }) => ({
    url: `${site.url}${base}/${entry.slug}`,
    lastModified: new Date(entry.updated ?? entry.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...entryRoutes];
}
