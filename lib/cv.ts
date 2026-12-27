import type { Metadata } from "next";
import { formatDate, getPage } from "./content";
import { ogImage } from "./og";
import { site } from "./site";

/**
 * The CV is written in cuts of the same nine years. They are not different
 * claims about the career: they are different answers to "what is this person
 * for", because a hiring manager reading for a lead and one reading for a
 * senior engineer are looking for opposite evidence in the same history.
 *
 * Only the engineering cut is published. The leadership cut is kept out of the
 * repository under .local/cv-leadership/, which git ignores and Next does not
 * build: its page, its Markdown route, its MDX and its PDF are all there, at
 * the paths they would occupy here. That directory's README says how to put it
 * back; the tab strip at the top of the page returns on its own once this list
 * holds more than one cut.
 *
 * Everything that differs between cuts lives here, the way lib/collections.ts
 * holds everything that differs between blog and notes.
 */
export type CvVariant = {
  /**
   * The file under content/pages, and the key the loader looks it up by.
   * "cv-leadership" stays in the union so the unpublished cut still type-checks
   * when it is copied back in.
   */
  slug: "cv-engineer" | "cv-leadership";
  /** Where the page is served. The engineering cut keeps the bare /cv. */
  path: string;
  /** Title in the tab and the social card. The <h1> comes from the MDX. */
  metaTitle: string;
  /**
   * The committed PDF rendered from this page's print view. One per cut: the
   * file you attach to an application is the whole point of having two.
   */
  pdf: string;
  /**
   * The same cut as Markdown, generated from the MDX rather than committed:
   * the source of a CV is more useful to anyone pasting it into a form or a
   * tracking system than a PDF they have to retype.
   */
  markdown: string;
  /** The name the Markdown download is saved under. */
  markdownFile: string;
  /** The word on this cut's tab in the switch at the top of the page. */
  switchLabel: string;
};

export const cvVariants = {
  /**
   * The default cut, and the one /cv serves: what was built, what it ran on,
   * and the numbers. Its PDF takes the plain filename, because that is the one
   * that gets attached to an application.
   */
  engineering: {
    slug: "cv-engineer",
    path: "/cv",
    metaTitle: "Engineering CV",
    pdf: "/michael-parkadze-cv.pdf",
    markdown: "/cv.md",
    markdownFile: "michael-parkadze-cv.md",
    switchLabel: "Engineering",
  },
} as const satisfies Record<string, CvVariant>;

export const cvVariantList = Object.values(cvVariants);

/** Page metadata for a cut. `description` is the MDX summary, read by the route. */
export function cvMetadata(variant: CvVariant, description: string): Metadata {
  return {
    title: variant.metaTitle,
    description,
    alternates: { canonical: variant.path },
    openGraph: {
      title: `${variant.metaTitle} | ${site.name}`,
      description,
      url: variant.path,
      images: [
        {
          url: ogImage(variant.metaTitle, description),
          width: 1200,
          height: 630,
          alt: variant.metaTitle,
        },
      ],
    },
  };
}

/**
 * A cut served as Markdown, for the two routes that offer it. The PDFs are
 * committed files rendered from the print stylesheet; this is built from the
 * same MDX the page renders, so it cannot fall out of step with the page the
 * way a committed file can.
 */
export async function cvMarkdownResponse(variant: CvVariant) {
  const page = await getPage(variant.slug);
  if (!page) return new Response("Not found", { status: 404 });

  const updated = page.updated
    ? `\n\nLast updated ${formatDate(page.updated)}.\n`
    : "\n";
  const body = `# ${page.title}\n\n${page.summary}\n\n${page.body.trim()}${updated}`;

  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "content-disposition": `attachment; filename="${variant.markdownFile}"`,
      "cache-control": "public, max-age=3600",
    },
  });
}
