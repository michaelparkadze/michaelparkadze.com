import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTop, Shell } from "@/components/shell";
import { getPage } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("consulting");
  return {
    title: "Consulting",
    description: page?.summary ?? site.description,
    alternates: { canonical: "/consulting" },
    openGraph: {
      title: `Consulting — ${site.name}`,
      description: page?.summary ?? site.description,
      url: "/consulting",
      images: [
        { url: "/og?title=Consulting", width: 1200, height: 630, alt: "Consulting" },
      ],
    },
  };
}

export default async function ConsultingPage() {
  const page = await getPage("consulting");
  if (!page) notFound();

  const content = await renderMdx(page.body);

  return (
    <Shell>
      <PageTop title={page.title} lede={page.summary || undefined} />
      <div className="prose mt-10">{content}</div>
      <p className="mt-16">
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </Shell>
  );
}
