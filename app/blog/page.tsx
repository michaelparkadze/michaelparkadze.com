import type { Metadata } from "next";
import Link from "next/link";
import { PageTop, Row, Section, Shell } from "@/components/shell";
import { collections } from "@/lib/collections";
import { formatDateShort, getPosts, yearOf } from "@/lib/content";
import { indexMetadata } from "@/lib/entry-meta";

export const metadata: Metadata = indexMetadata("blog");

export default async function BlogPage() {
  const posts = await getPosts();
  const years = [...new Set(posts.map((post) => yearOf(post.date)))];

  return (
    <Shell>
      <PageTop title={collections.blog.title} lede={collections.blog.lede} />

      {posts.length === 0 ? (
        <p className="mt-12 max-w-[34rem] text-ink-muted">
          Nothing published yet.
        </p>
      ) : (
        years.map((year) => (
          <Section key={year} label={year}>
            <ul>
              {posts
                .filter((post) => yearOf(post.date) === year)
                .map((post) => (
                  <Row
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    title={post.title}
                    meta={`${formatDateShort(post.date)}${post.draft ? ", draft" : ""}`}
                    note={post.summary}
                  />
                ))}
            </ul>
          </Section>
        ))
      )}

      <p className="mt-14 text-[0.9375rem]">
        <Link href="/feed.xml">Subscribe by RSS</Link>
      </p>
    </Shell>
  );
}
