import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getPage } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("cv");
  return {
    title: "CV",
    description: page?.summary ?? site.description,
    alternates: { canonical: "/cv" },
    openGraph: {
      title: `CV — ${site.name}`,
      description: page?.summary ?? site.description,
      url: "/cv",
      images: [{ url: "/og?title=CV", width: 1200, height: 630, alt: "CV" }],
    },
  };
}

export default async function CvPage() {
  const page = await getPage("cv");
  if (!page) notFound();

  const content = await renderMdx(page.body);

  return (
    <Shell>
      <PageTop title={page.title} lede={page.summary || undefined} />
      <div className="prose mt-10">{content}</div>
      <p className="mt-16 text-[0.9375rem] print:hidden">
        <a href="/michael-parkadze-cv.pdf" download>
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
