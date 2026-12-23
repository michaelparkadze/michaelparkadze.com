import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import { renderMdx } from "@/lib/mdx";

/**
 * The pointer to the other cut. A sentence, not a control: each cut is its own
 * URL, so moving between them is a navigation that survives a reload and works
 * with JavaScript off. A segmented control would also have been the only piece
 * of app furniture on a site otherwise made of text. Both cuts word this line
 * to the same length, so switching does not move the page under the reader.
 */
function CvSwitch({ current }: { current: CvVariant }) {
  const other = cvVariantList.find((variant) => variant.slug !== current.slug);
  if (!other) return null;

  return (
    <p className="mt-5 max-w-[34rem] text-[0.9375rem] text-ink-subtle print:hidden">
      {current.switchLabel} cut.{" "}
      <Link href={other.path}>Read the {other.switchLabel.toLowerCase()} one</Link>{" "}
      instead.
    </p>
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
