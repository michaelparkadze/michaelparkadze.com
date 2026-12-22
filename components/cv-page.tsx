import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { type CvVariant, cvVariantList } from "@/lib/cv";
import { renderMdx } from "@/lib/mdx";

/**
 * The switch between the two cuts. Two links in a pill rather than a control:
 * each cut is its own URL, so switching is a navigation, it survives a reload,
 * and it works with JavaScript off. The current one is a span, not a link to
 * the page you are already on.
 */
function CvSwitch({ current }: { current: CvVariant }) {
  return (
    <nav
      aria-label="CV version"
      className="mt-8 inline-flex gap-1 rounded-full border border-rule p-1 text-[0.875rem] print:hidden"
    >
      {cvVariantList.map((variant) => {
        const isCurrent = variant.slug === current.slug;
        const shape = "rounded-full px-3.5 py-1 no-underline";

        return isCurrent ? (
          <span
            key={variant.slug}
            aria-current="page"
            className={`${shape} bg-signal-sunk text-signal`}
          >
            {variant.switchLabel}
          </span>
        ) : (
          <Link
            key={variant.slug}
            href={variant.path}
            className={`${shape} text-ink-muted hover:text-signal`}
          >
            {variant.switchLabel}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * One CV page. Both cuts render through here, so the only difference between
 * /cv and /cv/engineer is which Markdown file is read and which PDF is offered.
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
        <p className="mt-6 text-[0.875rem] text-ink-subtle">
          Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>.
        </p>
      ) : null}
    </Shell>
  );
}
