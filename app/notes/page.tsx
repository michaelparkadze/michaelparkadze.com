import type { Metadata } from "next";
import Link from "next/link";
import { PageTop, Row, Section, Shell } from "@/components/shell";
import { formatDateShort, getNotes, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

const description =
  "Notes on building and running software: TypeScript, Node, AWS, security products, and running a team.";

export const metadata: Metadata = {
  title: "Notes",
  description,
  alternates: { canonical: "/notes" },
  openGraph: {
    title: `Notes — ${site.name}`,
    description,
    url: "/notes",
    images: [{ url: "/og?title=Notes", width: 1200, height: 630, alt: "Notes" }],
  },
};

export default async function NotesPage() {
  const notes = await getNotes();
  const years = [...new Set(notes.map((note) => yearOf(note.date)))];

  return (
    <Shell>
      <PageTop
        title="Notes"
        lede="What I have learned building software, written down so it is useful to someone other than me."
      />

      {notes.length === 0 ? (
        <p className="mt-12 max-w-[34rem] text-ink-muted">
          Nothing published yet.
        </p>
      ) : (
        years.map((year) => (
          <Section key={year} label={year}>
            <ul>
              {notes
                .filter((note) => yearOf(note.date) === year)
                .map((note) => (
                  <Row
                    key={note.slug}
                    href={`/notes/${note.slug}`}
                    title={note.title}
                    meta={`${formatDateShort(note.date)}${note.draft ? ", draft" : ""}`}
                    note={note.summary}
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
