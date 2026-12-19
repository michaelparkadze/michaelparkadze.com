import Link from "next/link";
import { Byline } from "@/components/byline";
import { PageTop, Shell } from "@/components/shell";
import { collections } from "@/lib/collections";
import { formatDate, type Collection, type Entry } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { site } from "@/lib/site";

export async function EntryArticle({
  collection,
  entry,
}: {
  collection: Collection;
  entry: Entry;
}) {
  const meta = collections[collection];
  const content = await renderMdx(entry.body);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": collection === "blog" ? "BlogPosting" : "Article",
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.date,
    dateModified: entry.updated ?? entry.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}${meta.base}/${entry.slug}`,
  };

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <PageTop
          title={entry.title}
          meta={
            <Byline
              date={
                meta.dated ? (
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                ) : (
                  <>
                    {"Updated "}
                    <time dateTime={entry.updated ?? entry.date}>
                      {formatDate(entry.updated ?? entry.date)}
                    </time>
                  </>
                )
              }
            />
          }
        />
        <div className="prose mt-10">{content}</div>
      </article>

      <p className="mt-16 text-[0.9375rem]">
        <Link href={meta.base}>{meta.backLabel}</Link>
      </p>
    </Shell>
  );
}
