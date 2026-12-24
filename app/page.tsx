import Link from "next/link";
import { Covers } from "@/components/covers";
import { Row, Section, Shell, TitleList } from "@/components/shell";
import { formatDateShort, getNotes, getPosts, yearOf } from "@/lib/content";
import { site } from "@/lib/site";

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
          almost certainly{" "}
          <a href={site.links.steam}>playing too many games</a>.
        </p>
      </div>

      {notes.length > 0 ? (
        <Section label="Notes">
          {/* Named by subject, so the list reads as a set of topics rather than
            * a set of articles. The same list is the whole of /notes. */}
          <TitleList
            items={notes.map((note) => ({
              href: `/notes/${note.slug}`,
              title: note.title,
            }))}
          />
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

      <Section label="Music">
        <p className="mb-4 max-w-[34rem] text-ink-muted">
          I play guitar. Two of them made it as far as{" "}
          <a href={site.links.youtube}>YouTube</a>.
        </p>
        <Covers />
      </Section>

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
          <li>
            <a href={site.links.steam}>Steam</a>
          </li>
        </ul>
      </Section>

    </Shell>
  );
}
