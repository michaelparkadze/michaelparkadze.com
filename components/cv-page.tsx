import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import { site } from "@/lib/site";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CvCopyMarkdown } from "@/components/cv-copy-markdown";
import { renderMdx } from "@/lib/mdx";

/**
 * The two ways to take the CV away, as a menu rather than two links: which one
 * you want depends on what you are about to do with the file, so the rows say
 * that rather than only naming the format.
 *
 * Built on `components/ui/dropdown-menu.tsx`, which is Base UI underneath, so
 * the panel closes on an outside click or Escape, the rows take arrow keys,
 * and focus returns to the trigger on close. Each row renders as the anchor it
 * needs to be, which keeps the download a plain link: right-click and "save
 * link as" still work, and so does the keyboard.
 */
function CvDownload({ variant }: { variant: CvVariant }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group flex cursor-pointer items-center gap-1.5 text-ink-subtle outline-none transition-colors hover:text-signal focus-visible:text-signal data-popup-open:text-ink">
        Download
        <svg
          aria-hidden="true"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[0.375rem] w-[0.625rem] transition-transform duration-200 group-data-popup-open:-rotate-180"
        >
          <path d="M1 1l4 4 4-4" />
        </svg>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="print:hidden">
        <DropdownMenuItem render={<a href={variant.pdf} download />}>
          PDF
          <span className="text-[0.8125rem] text-ink-subtle">To attach</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          render={
            <a href={variant.markdown} download={variant.markdownFile} />
          }
        >
          Markdown
          <span className="text-[0.8125rem] text-ink-subtle">To keep</span>
        </DropdownMenuItem>
        <CvCopyMarkdown href={variant.markdown} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * The switch between the cuts, as tabs rather than a sentence: a reader who
 * does not already know there is more than one version will not find out from
 * a line of prose, and the whole point of writing it twice is that they choose.
 *
 * Only drawn when there is something to switch between, so a single published
 * cut shows no tabs at all. One URL and one plain link per cut, so it survives
 * a reload and works with JavaScript off. Every tab is always drawn, in the
 * same order: the strip does not move or change width when you switch, so the
 * page does not shift under the reader. The current cut is the one in full ink
 * with the heavier underline; the others are muted.
 */
function CvSwitch({ current }: { current: CvVariant }) {
  return (
    <nav aria-label="CV version" className="flex gap-6">
      {cvVariantList.map((variant) =>
        variant.slug === current.slug ? (
          <span
            key={variant.slug}
            aria-current="page"
            className="text-ink underline decoration-signal decoration-2 underline-offset-[6px]"
          >
            {variant.switchLabel}
          </span>
        ) : (
          <Link
            key={variant.slug}
            href={variant.path}
            className="text-ink-subtle underline-offset-[6px]"
          >
            {variant.switchLabel}
          </Link>
        ),
      )}
    </nav>
  );
}

/** A URL as a CV prints it: no scheme, no www., no trailing slash. */
function bare(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/**
 * One CV page. Both cuts render through here, so the only difference between
 * /cv and /cv/leadership is which Markdown file is read and which PDF is
 * offered.
 *
 * The switch and the download are print:hidden: a printed CV should not
 * advertise that a second version of itself exists.
 */
export async function CvPage({ variant }: { variant: CvVariant }) {
  const page = await getPage(variant.slug);
  if (!page) notFound();

  const content = await renderMdx(page.body);

  // Nothing to switch between when only one cut is published.
  const hasSwitch = cvVariantList.length > 1;

  return (
    <Shell>
      {/* The document title on paper. PageTop's name is the link home, and a
        * relative href becomes a clickable annotation pointing at whatever
        * origin did the printing, so in print that link is hidden and this
        * plain heading stands in for it. On screen this is not rendered. */}
      <p className="cv-print-name hidden print:block">{site.name}</p>

      {/* Wrapped so print can restyle it: on paper a CV leads with the name,
        * so `.cv-head` hides the link home and the page's own "CV" heading,
        * leaving the summary under the name. On screen nothing changes. */}
      <div className="cv-head">
        <PageTop title={page.title} lede={page.summary || undefined} />
      </div>

      {/* Print only. A printed CV needs the contact details on it, which is
        * why "Elsewhere" is hidden in print: its link text reads as three bare
        * words once print strips the underline. Here the text is the address
        * itself, so it survives on paper and stays clickable in a PDF, where
        * the href is kept as a link annotation. */}
      <p className="hidden text-[0.875rem] text-ink-muted print:mt-2 print:block">
        <a href={`mailto:${site.email}`}>{site.email}</a> &middot; {site.location}{" "}
        &middot; <a href={site.links.github}>{bare(site.links.github)}</a>{" "}
        &middot; <a href={site.links.linkedin}>{bare(site.links.linkedin)}</a>
      </p>

      {/* Only when there is more than one cut to switch between. Hidden in
        * print, so a printed CV does not advertise another version of itself. */}
      {hasSwitch ? (
        <div className="mt-6 text-[0.9375rem] print:hidden">
          <CvSwitch current={variant} />
        </div>
      ) : null}

      {/* The download sits on the first heading's line, hard right, rather
        * than in a band of its own: it is something you do to the page, not a
        * section of it. `.cv-body` drops that heading's usual space above so
        * the two line up, and the menu is taken out of flow so it cannot push
        * the prose around. It prints as nothing, which is why the wrapper
        * keeps its own print margin rather than relying on the menu's. */}
      <div className="cv-body-wrap mt-12 print:mt-4">
        {/* Nudged down so the menu's smaller text sits on the heading's
          * baseline rather than riding above it. */}
        <div className="absolute top-[3px] right-0 text-[0.9375rem] print:hidden">
          <CvDownload variant={variant} />
        </div>
        <div className="cv-body prose">{content}</div>
      </div>

      {page.updated ? (
        <p className="mt-6 text-[0.875rem] text-ink-subtle print:mt-2">
          Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>.
        </p>
      ) : null}
    </Shell>
  );
}
