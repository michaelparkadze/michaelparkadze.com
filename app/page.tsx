import Link from "next/link";
import { Row, Section, Shell } from "@/components/shell";
import { formatDateShort, getNotes, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

export default async function HomePage() {
  const notes = (await getNotes()).slice(0, 4);

  return (
    <Shell>
      <h1 className="text-[1.0625rem] font-medium">{site.name}</h1>

      <div className="mt-6 max-w-[34rem] space-y-4 text-ink-muted">
        <p>
          I’m an engineer and founder in Tel Aviv. I’m building a
          security company with a co-founder, and I run{" "}
          <a href={site.links.gridline}>Gridline</a>, where we design and build
          software for other people. Previously, I was at{" "}
          <Link href="/notes/team-cymru">Team Cymru</Link>, leading the team
          that owned an attack surface management platform, and before that at{" "}
          <Link href="/notes/amplicy">Amplicy</Link>, where I was the second
          engineer until Team Cymru acquired it. I’ve been building
          software for seven years, most of it security products.
        </p>
        <p>
          I write things down here, mostly about building and running software.
        </p>
      </div>

      <Section label="Now">
        <ul className="space-y-5">
          <li>
            <p>
              <a href={site.links.gridline}>Gridline</a>
            </p>
            <p className="mt-1 max-w-[34rem] text-ink-muted">
              I founded it in 2025. We design and build software end to end, so
              nothing gets lost handing it from one to the other.
            </p>
          </li>
          <li>
            <p>A security company</p>
            <p className="mt-1 max-w-[34rem] text-ink-muted">
              I co-founded it in 2026 and run engineering. It’s early and
              not announced yet, so it has no name here. Ask me directly.
            </p>
          </li>
        </ul>
      </Section>

      <Section label="Writing">
        {notes.length > 0 ? (
          <>
            <ul>
              {notes.map((note) => (
                <Row
                  key={note.slug}
                  href={`/notes/${note.slug}`}
                  title={note.title}
                  meta={`${formatDateShort(note.date)} ${yearOf(note.date)}`}
                  note={note.summary}
                />
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem]">
              <Link href="/notes">All notes</Link>
            </p>
          </>
        ) : (
          <p className="max-w-[34rem] text-ink-muted">
            Nothing published yet. <Link href="/feed.xml">The feed</Link> will
            have it first.
          </p>
        )}
      </Section>

      <Section label="Before">
        <p className="max-w-[34rem] text-ink-muted">
          Before all of that, a blockchain payments app, where I led a team of
          five. <Link href="/cv">Here is the full CV</Link>.
        </p>
      </Section>

      <Section label="Consulting">
        <p className="max-w-[34rem] text-ink-muted">
          I take on a few projects a year. Usually product engineering, AWS
          architecture, or helping a team get set up and hire.{" "}
          <Link href="/consulting">Here is what that looks like</Link>.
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
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
        </ul>
      </Section>
    </Shell>
  );
}
