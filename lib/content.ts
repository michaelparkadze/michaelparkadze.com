import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { collections } from "./collections";

const CONTENT_DIR = path.join(process.cwd(), "content");

/** The two kinds of writing on the site. Posts are dated and read in order;
 * notes are evergreen and get revised in place. */
export type Collection = "blog" | "notes";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  draft?: boolean;
  tags?: string[];
  body: string;
};

export type Page = {
  slug: string;
  title: string;
  summary: string;
  updated?: string;
  body: string;
};

/** Drafts are visible while writing locally and never published. */
const includeDrafts = process.env.NODE_ENV !== "production";

/**
 * YAML parses an unquoted `date: 2026-12-19` into a Date, not a string, so every
 * front-matter date is normalised back to YYYY-MM-DD before anything slices it.
 */
function toIsoDate(value: unknown): string {
  if (!value) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

async function readMdxFile(dir: string, filename: string) {
  const raw = await fs.readFile(path.join(dir, filename), "utf8");
  const { data, content } = matter(raw);
  return { slug: filename.replace(/\.mdx?$/, ""), data, body: content };
}

async function listMdxFiles(dir: string) {
  try {
    const entries = await fs.readdir(dir);
    return entries.filter((name) => /\.mdx?$/.test(name) && !name.startsWith("_"));
  } catch {
    return [];
  }
}

export async function getEntries(collection: Collection): Promise<Entry[]> {
  const dir = path.join(CONTENT_DIR, collection);
  const files = await listMdxFiles(dir);

  const entries = await Promise.all(
    files.map(async (filename) => {
      const { slug, data, body } = await readMdxFile(dir, filename);
      return {
        slug,
        title: String(data.title ?? slug),
        summary: String(data.summary ?? ""),
        date: toIsoDate(data.date),
        updated: data.updated ? toIsoDate(data.updated) : undefined,
        draft: Boolean(data.draft),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
        body,
      } satisfies Entry;
    }),
  );

  /**
   * Posts are read newest first. Notes print no date anywhere a reader can see
   * one, so sorting them by date would put them in an order nobody can account
   * for: they go alphabetically instead, which at least explains itself.
   */
  const byDate = (a: Entry, b: Entry) => b.date.localeCompare(a.date);
  const byTitle = (a: Entry, b: Entry) => a.title.localeCompare(b.title, "en");

  return entries
    .filter((entry) => includeDrafts || !entry.draft)
    .sort(collections[collection].dated ? byDate : byTitle);
}

export async function getEntry(
  collection: Collection,
  slug: string,
): Promise<Entry | null> {
  const entries = await getEntries(collection);
  return entries.find((entry) => entry.slug === slug) ?? null;
}

export const getPosts = () => getEntries("blog");
export const getPost = (slug: string) => getEntry("blog", slug);
export const getNotes = () => getEntries("notes");
export const getNote = (slug: string) => getEntry("notes", slug);

export async function getPage(slug: string): Promise<Page | null> {
  const dir = path.join(CONTENT_DIR, "pages");
  try {
    const { data, body } = await readMdxFile(dir, `${slug}.mdx`);
    return {
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      updated: data.updated ? toIsoDate(data.updated) : undefined,
      body,
    };
  } catch {
    return null;
  }
}

/** 2 December 2026 */
export function formatDate(date: string) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

/** 2 Dec */
export function formatDateShort(date: string) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function yearOf(date: string) {
  return date.slice(0, 4);
}
