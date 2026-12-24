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
 * The panel hangs from the right edge, because the control sits at the right
 * edge of the row and a panel opening leftwards from there would run off the
 * column. Each row says what the format is for, since "PDF or Markdown" is a
 * question about what you are about to do with it rather than about the file.
 */
function CvDownload({ variant }: { variant: CvVariant }) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-ink-subtle underline decoration-transparent underline-offset-[6px] transition-colors group-open:text-ink hover:text-signal hover:decoration-current [&::-webkit-details-marker]:hidden">
        Download
        <svg
          aria-hidden="true"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[0.375rem] w-[0.625rem] transition-transform duration-200 group-open:-rotate-180"
        >
          <path d="M1 1l4 4 4-4" />
        </svg>
      </summary>

      <div className="absolute right-0 top-full z-10 mt-3 min-w-[13.5rem] overflow-hidden rounded-[3px] border border-rule bg-paper py-1 shadow-[0_6px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
        <CvDownloadItem href={variant.pdf} label="PDF" note="To attach" />
        <CvDownloadItem
          href={variant.markdown}
          download={variant.markdownFile}
          label="Markdown"
          note="To paste"
        />
      </div>
    </details>
  );
}

/** One row of the download menu: the format, and what you would use it for. */
function CvDownloadItem({
  href,
  download,
  label,
  note,
}: {
  href: string;
  download?: string;
  label: string;
  note: string;
}) {
  return (
    <a
      href={href}
      download={download ?? true}
      className="flex items-baseline justify-between gap-6 px-4 py-2 text-ink no-underline transition-colors hover:bg-paper-sunk hover:text-ink"
    >
      {label}
      <span className="text-[0.8125rem] text-ink-subtle">{note}</span>
    </a>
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
        <CvSwitch current={variant} />
        <CvDownload variant={variant} />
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
