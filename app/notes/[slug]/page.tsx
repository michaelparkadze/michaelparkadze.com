import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Byline } from "@/components/byline";
import { PageTop, Shell } from "@/components/shell";
import { formatDate, getNote, getNotes } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};

  const url = `/notes/${note.slug}`;
  const ogImage = `/og?title=${encodeURIComponent(note.title)}`;

  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      url,
      publishedTime: note.date ? new Date(note.date).toISOString() : undefined,
      modifiedTime: note.updated ? new Date(note.updated).toISOString() : undefined,
      authors: [site.url],
      images: [{ url: ogImage, width: 1200, height: 630, alt: note.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.summary,
      images: [ogImage],
    },
  };
}

export default async function NotePage({ params }: Params) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  const content = await renderMdx(note.body);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    dateModified: note.updated ?? note.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/notes/${note.slug}`,
  };

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <PageTop
          title={note.title}
          meta={
            <Byline
              date={
                <>
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                  {note.updated ? (
                    <>
                      {", updated "}
                      <time dateTime={note.updated}>
                        {formatDate(note.updated)}
                      </time>
                    </>
                  ) : null}
                </>
              }
            />
          }
        />
        <div className="prose mt-10">{content}</div>
      </article>

      <p className="mt-16 text-[0.9375rem]">
        <Link href="/notes">All notes</Link>
      </p>
    </Shell>
  );
}
