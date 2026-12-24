import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
          <span className="text-[0.8125rem] text-ink-subtle">To paste</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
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
