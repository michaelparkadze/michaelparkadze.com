import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import { renderMdx } from "@/lib/mdx";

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
    <nav
      aria-label="CV version"
      className="mt-6 flex justify-end gap-6 text-[0.9375rem] print:hidden"
    >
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
      <CvSwitch current={variant} />

      <div className="prose mt-10">{content}</div>

      <p className="mt-16 text-[0.9375rem] print:hidden">
        <a href={variant.pdf} download>
          Download as PDF
        </a>
      </p>

      {page.updated ? (
        <p className="mt-6 text-[0.875rem] text-ink-subtle print:mt-2">
          Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>.
        </p>
      ) : null}
    </Shell>
  );
}
