import type { Metadata } from "next";
import { site } from "./site";

/**
 * The CV exists in two cuts of the same nine years. They are not different
 * claims about the career: they are different answers to "what is this person
 * for", because a hiring manager reading for a lead and one reading for a
 * senior engineer are looking for opposite evidence in the same history.
 *
 * Everything that differs between the two lives here, the way lib/collections.ts
 * holds everything that differs between blog and notes.
 */
export type CvVariant = {
  /** The file under content/pages, and the key the loader looks it up by. */
  slug: "cv" | "cv-engineer";
  /** Where the page is served. The leadership cut keeps the bare /cv. */
  path: string;
  /** Title in the tab and the social card. The <h1> comes from the MDX. */
  metaTitle: string;
  /**
   * The committed PDF rendered from this page's print view. One per cut: the
   * file you attach to an application is the whole point of having two.
   */
  pdf: string;
  /** How this cut is offered from the other one, in one sentence. */
  crossLink: string;
};

export const cvVariants = {
  /** Fewer tools, more team. What the job cost and what it returned. */
  leadership: {
    slug: "cv",
    path: "/cv",
    metaTitle: "CV",
    pdf: "/michael-parkadze-cv.pdf",
    crossLink: "the leadership version",
  },
  /** What was built, what it ran on, and what the numbers were. */
  engineering: {
    slug: "cv-engineer",
    path: "/cv/engineer",
    metaTitle: "CV — engineering",
    pdf: "/michael-parkadze-cv-engineering.pdf",
    crossLink: "the engineering version",
  },
} as const satisfies Record<string, CvVariant>;

export const cvVariantList = Object.values(cvVariants);

/** The other cut, for the line at the foot of a CV page. */
export function otherCv(variant: CvVariant): CvVariant {
  return variant.slug === cvVariants.leadership.slug
    ? cvVariants.engineering
    : cvVariants.leadership;
}

/** Page metadata for a cut. `description` is the MDX summary, read by the route. */
export function cvMetadata(variant: CvVariant, description: string): Metadata {
  return {
    title: variant.metaTitle,
    description,
    alternates: { canonical: variant.path },
    openGraph: {
      title: `${variant.metaTitle} — ${site.name}`,
      description,
      url: variant.path,
      images: [
        {
          url: `/og?title=${encodeURIComponent(variant.metaTitle)}`,
          width: 1200,
          height: 630,
          alt: variant.metaTitle,
        },
      ],
    },
  };
}
