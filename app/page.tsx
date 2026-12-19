import Link from "next/link";
import { Row, Section, Shell } from "@/components/shell";
import { formatDateShort, getNotes, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

export default async function HomePage() {
  const notes = (await getNotes()).slice(0, 8);

  return (
    <Shell>
      <h1 className="text-[1.0625rem] font-medium">{site.name}</h1>

      <div className="mt-6 max-w-[34rem] space-y-4 text-ink-muted">
        <p>
          I&rsquo;m an engineer and founder. I work on engineering at a
          cybersecurity startup I co-founded, still in stealth, and I run{" "}
          <a href={site.links.gridline}>Gridline</a>, where we design and build
          software for other people.
        </p>
        <p>
          Previously I worked at{" "}
          <Link href="/notes/team-cymru">Team Cymru</Link>, where I led the team
          that owned <a href={site.links.orbit}>Pure Signal Orbit</a>, their
          attack surface management platform, and at{" "}
          <Link href="/notes/amplicy">Amplicy</Link>, where I was the second
          engineer until Team Cymru acquired us and folded the product into
          Orbit. I&rsquo;ve been coding for nine years.
        </p>
        <p>
          What I care about most is making complicated systems easy to
          understand and good to use. That is most of what I write about here.
        </p>
        <p>
          I&rsquo;m married, deep into music, and still play more games than I
          should.
        </p>
      </div>

      <Section label="Consulting">
        <p className="max-w-[34rem] text-ink-muted">
          I take on a few projects a year. Usually product engineering, AWS
          architecture, or helping a team get set up and hire.{" "}
          <Link href="/consulting">Here is what that looks like</Link>.
        </p>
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

      <Section label="Elsewhere">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link href="/cv">CV</Link>
          </li>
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
