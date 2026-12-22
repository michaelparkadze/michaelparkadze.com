import type { Metadata } from "next";
import { collections } from "./collections";
import { getEntry, type Collection } from "./content";
import { site } from "./site";

export async function entryMetadata(
  collection: Collection,
  slug: string,
): Promise<Metadata> {
  const entry = await getEntry(collection, slug);
  if (!entry) return {};

  const url = `${collections[collection].base}/${entry.slug}`;
  const ogImage = `/og?title=${encodeURIComponent(entry.title)}`;

  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: entry.title,
      description: entry.summary,
      url,
      publishedTime: entry.date ? new Date(entry.date).toISOString() : undefined,
      modifiedTime: entry.updated
        ? new Date(entry.updated).toISOString()
        : undefined,
      authors: [site.url],
      images: [{ url: ogImage, width: 1200, height: 630, alt: entry.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.summary,
      images: [ogImage],
    },
  };
}

export function indexMetadata(collection: Collection): Metadata {
  const meta = collections[collection];
  return {
    title: meta.title,
    description: meta.lede,
    alternates: { canonical: meta.base },
    openGraph: {
      title: `${meta.title} | ${site.name}`,
      description: meta.lede,
      url: meta.base,
      images: [
        {
          url: `/og?title=${encodeURIComponent(meta.title)}`,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
  };
}
