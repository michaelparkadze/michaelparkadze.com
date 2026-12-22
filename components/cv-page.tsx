import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, otherCv } from "@/lib/cv";
import { renderMdx } from "@/lib/mdx";

/**
 * One CV page. Both cuts render through here, so the only difference between
 * /cv and /cv/engineer is which Markdown file is read and which PDF is offered.
 *
 * The link across to the other cut is print:hidden along with the download:
 * a printed CV should not advertise that a second version of itself exists.
 */
export async function CvPage({ variant }: { variant: CvVariant }) {
  const page = await getPage(variant.slug);
  if (!page) notFound();

  const content = await renderMdx(page.body);
  const other = otherCv(variant);

  return (
    <Shell>
      <PageTop title={page.title} lede={page.summary || undefined} />
      <div className="prose mt-10">{content}</div>

      <div className="mt-16 space-y-2 text-[0.9375rem] print:hidden">
        <p>
          <a href={variant.pdf} download>
            Download as PDF
          </a>
        </p>
        <p className="text-ink-muted">
          Reading for a different kind of role? There is{" "}
          <Link href={other.path}>{other.crossLink}</Link>.
        </p>
      </div>

      {page.updated ? (
        <p className="mt-6 text-[0.875rem] text-ink-subtle">
          Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>.
        </p>
      ) : null}
    </Shell>
  );
}
