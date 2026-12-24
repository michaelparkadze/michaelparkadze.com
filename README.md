# michaelparkadze.com

Personal site: a blog, notes, and a CV. Next.js on the App Router, Tailwind v4,
Markdown content on disk, deployed on Vercel.

## Running it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build, must pass before pushing
```

## The two collections

Writing is split in two, and the difference is whether a piece is finished when
it is published.

| Directory       | URL      | What goes there                                                  |
| --------------- | -------- | ---------------------------------------------------------------- |
| `content/blog`  | `/blog`  | Dated pieces, written once and left alone. In the RSS feed.        |
| `content/notes` | `/notes` | Evergreen pages kept up to date: what I use, what I think, lists.  |

Both read through the same loader, so adding a file is the only step. The file
name becomes the URL: `content/blog/why-pnpm-workspaces.mdx` is served at
`/blog/why-pnpm-workspaces`.

```bash
cp content/blog/_template.mdx content/blog/my-new-post.mdx
```

Front matter, the same for both:

| Field     | Required | Notes                                                           |
| --------- | -------- | --------------------------------------------------------------- |
| `title`   | yes      | Shown as the page heading and the `<title>`.                      |
| `summary` | yes      | One sentence. Blog index, RSS, OG tags and search. Not the notes index. |
| `date`    | yes      | `YYYY-MM-DD`. Sorts the index and sets the RSS date.              |
| `updated` | no       | `YYYY-MM-DD`. A note shows this instead of `date`.                |
| `draft`   | no       | `true` keeps it on localhost only.                                |
| `tags`    | no       | A list. Stored but not yet surfaced in the design.                |

Files starting with `_` are ignored, which is why the template never appears.

The home page, the index pages, and the sitemap all read these directories. The
RSS feed carries blog posts only: notes get revised in place, and republishing
them on every edit would be noise in a reader.

A section on the home page renders only when it has something in it, so an empty
`content/notes` leaves no empty heading behind.

### How the two indexes differ

The blog index is a list of rows: title, date, summary, one rule between each.
The notes index is `TitleList` in `components/shell.tsx`, which is the same two
columns of bare titles that the home page uses, and the home page and `/notes`
render it from the same component so the two cannot drift apart.

Notes carry no date and no summary on the index. A note is either current or it
gets rewritten, so a date beside one says nothing a reader can use, and the
subject in the title is the whole entry. That only works if notes are named
after their subject rather than given headlines: `Deadlines, process and people`
reads as a topic in a list of topics, and `Nobody asked the engineer` does not.
The note page itself prints `Updated <date>`, taken from `updated` and falling
back to `date`.

Order follows from that. Posts sort newest first; notes sort by title, because
an index that prints no dates should not be ordered by one. `dated` in
`lib/collections.ts` picks which, and it is the only switch. If the notes ever
want a curated order instead, that is the line to change.

## Photographs in a post

Drop the files in `public/images/<post-slug>/`, then put a gallery in the MDX:

```mdx
<Photos>
  <Photo src="/images/team-cymru/offsite.jpg" alt="The team at an offsite" caption="Offsite, 2024" />
</Photos>
```

Each picture is a print: a cream card with a handwritten caption underneath, the
cards leaning alternately left and right. The strip breaks out of the text
column to the full width of the window, so a few prints sit in a centred row
with no scrollbar and start scrolling sideways only once they no longer fit.
Clicking one opens it whole, over the page: there it is shown uncropped, and
arrow keys or the side buttons move between pictures. Escape closes it.

`caption` is the handwriting on the print and is read by everyone; `alt`
describes the picture for anyone who cannot see it. They do different jobs, so
write both. A `<Photo />` with no `src` renders an empty frame, which is how a
gallery can wait for its pictures without the page looking broken.

A tall photograph loses its top and bottom to the square frame, which can take
somebody's head off. `focus="top"` (or `"bottom"`) keeps that end instead.

A wide photograph has the opposite problem: the square frame takes about a
fifth off each end, which loses whoever is standing at the edge of a group.
`wide` renders that print in a 16:9 frame instead, at roughly twice the
width, and the strip still fits a phone.

## The CV, in two cuts

The same nine years, written twice, because a hiring manager reading for a lead
and one reading for a senior engineer are looking for opposite evidence in the
same history.

| File                              | URL               | Written for                                                   |
| --------------------------------- | ----------------- | ------------------------------------------------------------- |
| `content/pages/cv-engineer.mdx`   | `/cv`             | Senior engineer. What was built, what it ran on, the numbers.  |
| `content/pages/cv-leadership.mdx` | `/cv/leadership`  | Leadership. Scope, hiring, delivery. Light on tools.           |

The engineering cut is the default, so it holds the bare `/cv` and the bare
`michael-parkadze-cv.pdf`, which is the file that gets attached to an
application. `/cv/engineer` served it before and now redirects, in
`next.config.ts`.

Front matter is a page's: `title`, `summary`, `updated`, no `date` and no
`draft`. Bump `updated` when the content changes; the page prints it at the
bottom. Both render through `components/cv-page.tsx`, and everything that
differs between them — route, PDF, tab title, the word on its tab — lives in
`lib/cv.ts`. Adding a third cut is a row in `cvVariants`, a
`page.tsx` of five lines, and an MDX file.

The two cuts are switched with tabs under the lede, right-aligned so the strip
sits in the same place on both pages and nothing moves when you switch. Both
tabs are always drawn: the current cut is in full ink with a heavier underline,
the other is muted. They are plain links to two URLs, so the switch survives a
reload and works with JavaScript off.

The cuts sit on the left of that row and Download on the right, as a menu built
on `components/ui/dropdown-menu.tsx`. The panel hangs from the right edge,
since one opening leftwards from a right-aligned control would run off the
column. It offers two things:

| Format | Where it comes from |
| --- | --- |
| PDF | The committed file in `public/`, rendered from the print view. |
| Markdown | `/cv.md` and `/cv/leadership.md`, generated from the MDX at build. |

The Markdown is for anyone pasting the CV into a form or an applicant tracking
system rather than reading it. Both routes are `force-static` and send a
`content-disposition` filename, so they save as `michael-parkadze-cv.md` and
`michael-parkadze-cv-leadership.md` rather than as the route name. Because they
are built from the same MDX the page renders, they cannot drift from the page
the way the committed PDFs can.

Each row names the format and what it is for, because choosing between PDF and
Markdown is a question about what you are about to do with the file rather than
about the file. Each renders as the anchor it needs to be, so the rows stay
real links: "save link as" and the keyboard both work.

The tabs and the download are `print:hidden`: a printed CV should not advertise
that a second version of itself exists.

### Placeholder numbers

Both cuts carry `XX` where a figure belongs and I did not have one. They are
meant to be filled in, and they are deliberately ugly so that no draft goes out
with an invented metric on it. Find every one before sending a CV anywhere:

```bash
grep -n 'XX' content/pages/cv-*.mdx
```

The committed PDFs are rendered from these pages, so they are stale until both
the placeholders are replaced and the PDFs are regenerated.

### The dropdown, and shadcn

`components/ui/dropdown-menu.tsx` came from shadcn's Base UI registry, not the
Radix one:

```bash
pnpm dlx shadcn@latest init -b base -p nova
pnpm dlx shadcn@latest add dropdown-menu
```

Base UI handles what a `<details>` cannot: an outside click and Escape close
the panel, arrow keys move between rows, focus returns to the trigger, and the
trigger and rows carry the right ARIA. It is the second client component on the
site, after `components/photos.tsx`.

**Do not re-run `init` without reading its diff.** It rewrote `app/globals.css`
and `app/layout.tsx` here: it replaced Instrument Sans with Geist, pointed
`--font-sans` at itself, applied `bg-background text-foreground` to `body` over
the paper and ink tokens, set a border colour on `*`, added about thirty unused
tokens, and redefined the `dark:` variant as `&:is(.dark *)`. That last one is
the quiet one: this site switches on `prefers-color-scheme` and sets no `.dark`
class, so every `dark:` utility on the site would have stopped working. Both
files were reverted and only the component was kept, which is the part shadcn
intends you to own.

The component was then edited to use this site's tokens. Passing
`--no-css-variables` is also a trap: it inlines raw values into class names and
emits invalid classes such as `bg-oklch(1 0 0)`, which generate no CSS at all.

### Regenerating the PDFs

Both pages share the print stylesheet in `app/globals.css`, and each has a
committed PDF rendered from it. Committed files do not update themselves, so
regenerate the one you changed.

```bash
pnpm build && pnpm start &          # serves on :3000
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/michael-parkadze-cv.pdf" \
  http://localhost:3000/cv

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/michael-parkadze-cv-leadership.pdf" \
  http://localhost:3000/cv/leadership
```

Cmd+P on either page and "Save as PDF" gives the same result by hand.

The leadership cut lands on two pages and the engineering cut on three, the
third being a full `Stack` section. Check after editing, because a last page
holding nothing but `Elsewhere` is worse than cutting a bullet:

```bash
pdftotext -layout public/michael-parkadze-cv.pdf - | less
```

## Outbound links

Gridline, GitHub, LinkedIn, YouTube and the Orbit announcement all live in
`links` in `lib/site.ts`. Nothing hardcodes a URL anywhere else.

## Layout of the code

```
app/                        routes, one directory per page
  blog/, notes/             the two collections, same shape
  og/route.tsx              social card images, /og?title=...
  feed.xml/route.ts         RSS 2.0, blog posts only
components/shell.tsx        the single column, PageTop, Section, Row
components/entry-article.tsx one article page, shared by both collections
lib/collections.ts          everything that differs between blog and notes
lib/content.ts              reads and sorts the Markdown
lib/entry-meta.ts           per-page titles, OG tags, canonical URLs
lib/mdx.ts                  Markdown to React, with code highlighting
lib/site.ts                 name, URL, email, outbound links
app/globals.css             design tokens, base styles, prose, print
```

Light and dark follow the operating system through `prefers-color-scheme`.
There is no theme toggle, and no JavaScript involved in the choice.

## Deployment

Pushes to `main` deploy to production on Vercel. Pull requests get preview URLs.
