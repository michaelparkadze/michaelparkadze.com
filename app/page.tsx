import Link from "next/link";
import { Row, Section, Shell } from "@/components/shell";
import { formatDateShort, getNotes, getPosts, yearOf } from "@/lib/content";
import { covers, site } from "@/lib/site";

export default async function HomePage() {
  const [posts, notes] = await Promise.all([getPosts(), getNotes()]);

  return (
    <Shell>
      <h1 className="text-[1.0625rem] font-medium">{site.name}</h1>

      <div className="mt-6 max-w-[34rem] space-y-4 text-ink-muted">
        <p>
          I&rsquo;m an engineer and founder. I work on engineering at a stealth
          cybersecurity startup, and I run{" "}
          <a href={site.links.gridline}>Gridline</a>.
        </p>
        <p>
          Previously I worked at <Link href="/blog/team-cymru">Team Cymru</Link>,
          where I led the team that owned{" "}
          <a href={site.links.orbit}>Orbit</a>, formerly{" "}
          <Link href="/blog/amplicy">Amplicy</Link>. Nine years of writing
          software, and a good chunk of it spent helping other people find their
          way in.
        </p>
        <p>
          Most of what I do comes down to making a complicated thing feel
          obvious. I&rsquo;m married well above my level, a big music fan, and
          almost certainly playing too many games.
        </p>
      </div>

      {notes.length > 0 ? (
        <Section label="Notes">
          {/* Named by subject, so the list reads as a set of topics rather than
            * a set of articles. No dates: a note is current or it is rewritten. */}
          <ul className="columns-1 gap-x-10 sm:columns-2">
            {notes.map((note) => (
              <li key={note.slug} className="mb-2 break-inside-avoid">
                <Link href={`/notes/${note.slug}`}>{note.title}</Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {posts.length > 0 ? (
        <Section label="Blog">
          <ul>
            {posts.slice(0, 8).map((post) => (
              <Row
                key={post.slug}
                href={`/blog/${post.slug}`}
                title={post.title}
                meta={`${formatDateShort(post.date)} ${yearOf(post.date)}`}
                note={post.summary}
              />
            ))}
          </ul>
          {posts.length > 8 ? (
            <p className="mt-5 text-[0.9375rem]">
              <Link href="/blog">All posts</Link>
            </p>
          ) : null}
        </Section>
      ) : null}

      {covers.length > 0 ? (
        <Section label="Music">
          <p className="max-w-[34rem] text-ink-muted">
            I play guitar. Two covers have made it as far as YouTube.
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {covers.map((cover) => (
              <li key={cover.href}>
                <a href={cover.href}>{cover.title}</a>{" "}
                <span className="text-[0.875rem] text-ink-subtle">
                  {cover.year}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <Section label="Connect">
        <p className="max-w-[34rem] text-ink-muted">
          Reach me at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={site.links.github}>GitHub</a>
          </li>
          <li>
            <a href={site.links.linkedin}>LinkedIn</a>
          </li>
        </ul>
      </Section>

    </Shell>
  );
}
