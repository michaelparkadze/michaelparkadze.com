import type { Metadata } from "next";
import Link from "next/link";
import { Section, Shell } from "@/components/shell";
import { formatDateShort, getNotes, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Notes on building and running production software: TypeScript, Node, AWS, security platforms, and leading engineering teams.",
  alternates: { canonical: "/notes" },
  openGraph: {
    title: `Notes — ${site.name}`,
    description:
      "Notes on building and running production software: TypeScript, Node, AWS, security platforms, and leading engineering teams.",
    url: "/notes",
    images: [{ url: "/og?title=Notes", width: 1200, height: 630, alt: "Notes" }],
  },
};

export default async function NotesPage() {
  const notes = await getNotes();
  const years = [...new Set(notes.map((note) => yearOf(note.date)))];

  return (
    <Shell>
      <h1 className="text-[1.75rem] leading-tight">Notes</h1>
      <p className="mt-4 max-w-[34rem] text-ink-muted">
        What I have learned building production software, written down so it is
        useful to someone other than me. Mostly TypeScript, Node, AWS, security
        platforms, and the work of running a team.{" "}
        <Link href="/feed.xml">RSS</Link>.
      </p>

      {notes.length === 0 ? (
        <p className="mt-12 max-w-[34rem] text-ink-muted">
          Nothing published yet.
        </p>
      ) : (
        years.map((year) => (
          <Section key={year} label={year}>
            <ul className="space-y-5">
              {notes
                .filter((note) => yearOf(note.date) === year)
                .map((note) => (
                  <li key={note.slug}>
                    <p>
                      <Link href={`/notes/${note.slug}`}>{note.title}</Link>{" "}
                      <span className="whitespace-nowrap text-ink-subtle">
                        {formatDateShort(note.date)}
                      </span>
                      {note.draft ? (
                        <span className="ml-2 text-ink-subtle">draft</span>
                      ) : null}
                    </p>
                    {note.summary ? (
                      <p className="mt-1 max-w-[34rem] text-ink-muted">
                        {note.summary}
                      </p>
                    ) : null}
                  </li>
                ))}
            </ul>
          </Section>
        ))
      )}
    </Shell>
  );
}
