import Link from "next/link";
import { Section, Shell } from "@/components/shell";
import { getNotes, formatDateShort, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

const now = [
  {
    name: "Gridline",
    href: site.links.gridline,
    role: "founder",
    years: "2025 to now",
    note: "A design and engineering studio that takes products from a blank page to production, with no handoff between design and engineering.",
  },
  {
    name: "A security company",
    role: "co-founder and VP Engineering",
    years: "2026 to now",
    note: "Early stage, and not announced yet. Happy to talk about it directly.",
  },
];

export default async function HomePage() {
  const notes = (await getNotes()).slice(0, 4);

  return (
    <Shell>
      <h1 className="text-[2.125rem] leading-[1.15] sm:text-[2.5rem]">
        Michael Parkadze
      </h1>

      <p className="mt-5 max-w-[34rem] text-ink-muted">
        Full-stack engineer in Tel Aviv. Seven years building production
        software, most of it in cybersecurity: second engineer on an external
        attack surface management platform, through its acquisition, and then
        lead of the team that owned it.
      </p>

      <Section label="Now">
        <ul className="space-y-6">
          {now.map((item) => (
            <li key={item.name}>
              <p>
                {item.href ? (
                  <a href={item.href}>{item.name}</a>
                ) : (
                  <span>{item.name}</span>
                )}
                , {item.role}.{" "}
                <span className="text-ink-subtle">{item.years}</span>
              </p>
              <p className="mt-1 max-w-[34rem] text-ink-muted">{item.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Writing">
        {notes.length > 0 ? (
          <>
            <ul className="space-y-4">
              {notes.map((note) => (
                <li key={note.slug}>
                  <p>
                    <Link href={`/notes/${note.slug}`}>{note.title}</Link>{" "}
                    <span className="whitespace-nowrap text-ink-subtle">
                      {formatDateShort(note.date)} {yearOf(note.date)}
                    </span>
                  </p>
                  {note.summary ? (
                    <p className="mt-1 max-w-[34rem] text-ink-muted">
                      {note.summary}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Link href="/notes">All notes</Link>
            </p>
          </>
        ) : (
          <p className="max-w-[34rem] text-ink-muted">
            Notes on building and running software are going up here shortly.{" "}
            <Link href="/feed.xml">Subscribe by RSS</Link> if you want them as
            they land.
          </p>
        )}
      </Section>

      <Section label="Before">
        <p className="max-w-[34rem] text-ink-muted">
          Team Cymru, which acquired Amplicy, from 2021 to 2025: second engineer
          on the product, then senior full-stack engineer, then lead of the team
          of six that owned the platform after the acquisition. Before that, a
          blockchain payments startup. The{" "}
          <Link href="/cv">full CV is here</Link>.
        </p>
      </Section>

      <Section label="Work with me">
        <p className="max-w-[34rem] text-ink-muted">
          I take on a small number of consulting engagements a year, usually
          product engineering, AWS architecture, or setting up and leading a
          team. <Link href="/consulting">What that looks like</Link>.
        </p>
      </Section>

      <Section label="Elsewhere">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={site.links.github}>GitHub</a>
          </li>
          <li>
            <a href={site.links.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
          </li>
        </ul>
      </Section>
    </Shell>
  );
}
