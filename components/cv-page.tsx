import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import { renderMdx } from "@/lib/mdx";

/**
 * The two ways to take the CV away. A <details> rather than a menu built from
 * state: it is the one native control that opens and closes without
 * JavaScript, which keeps this page server-rendered like the rest of the site.
 *
 * The PDF is the committed file for attaching to an application. The Markdown
 * is generated from the same MDX the page renders, for anyone pasting it into
 * a form or an applicant tracking system rather than reading it.
 */
function CvDownload({ variant }: { variant: CvVariant }) {
  return (
    <details className="group relative">
      <summary className="cursor-pointer list-none text-ink-subtle underline underline-offset-[6px] marker:content-none hover:text-signal [&::-webkit-details-marker]:hidden">
        Download
      </summary>
      <div className="absolute left-0 top-full z-10 mt-3 flex min-w-[9rem] flex-col gap-2 border border-rule bg-paper px-4 py-3">
        <a href={variant.pdf} download>
          PDF
        </a>
        <a href={variant.markdown} download={variant.markdownFile}>
          Markdown
        </a>
      </div>
    </details>
  );
}

/**
 * The switch between the two cuts, as tabs rather than a sentence: a reader
 * who does not already know there are two versions will not find out from a
 * line of prose, and the whole point of writing it twice is that they choose.
 *
 * Still two URLs and two plain links, so it survives a reload and works with
 * JavaScript off. Both tabs are always drawn, in the same order, hard against
 * the right edge of the column: the strip does not move or change width when
 * you switch, so the page does not shift under the reader. The current cut is
 * the one in full ink with the heavier underline; the other is muted.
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

  return (
    <Shell>
      <PageTop title={page.title} lede={page.summary || undefined} />

      {/* One row: what you can take away on the left, which cut you are
        * reading on the right. Both are print:hidden, so a printed CV does not
        * advertise that a second version of itself exists. */}
      <div className="mt-6 flex items-baseline justify-between text-[0.9375rem] print:hidden">
        <CvDownload variant={variant} />
        <CvSwitch current={variant} />
      </div>

      <div className="prose mt-10">{content}</div>

      {page.updated ? (
        <p className="mt-6 text-[0.875rem] text-ink-subtle print:mt-2">
          Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>.
        </p>
      ) : null}
    </Shell>
  );
}
