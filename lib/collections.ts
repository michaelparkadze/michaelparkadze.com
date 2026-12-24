import type { Collection } from "./content";

/**
 * Everything that differs between the two collections lives here, so the two
 * route files stay thin and cannot drift apart.
 */
export const collections = {
  blog: {
    label: "Blog",
    base: "/blog",
    title: "Blog",
    lede: "Longer pieces, written once and left alone. Mostly what building and running software has taught me.",
    backLabel: "All posts",
    /** Dated: shown with a date, sorted newest first. */
    dated: true,
  },
  notes: {
    label: "Notes",
    base: "/notes",
    title: "Notes",
    lede: "Shorter pages I keep up to date rather than publish and forget: what I use, what I think, what is worth a look.",
    backLabel: "All notes",
    /** Undated: no date on the index, so the list is sorted by title. */
    dated: false,
  },
} as const satisfies Record<Collection, unknown>;
