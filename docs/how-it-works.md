# How this site is built

Notes to myself, mostly, and to anyone who wants to take this apart and use it.
The site is a Next.js app on the App Router with Tailwind v4 and Markdown on
disk. Nothing here is clever, and the parts that look odd are usually odd on
purpose; where that is true, the reason is written down.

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

## The CV

One cut is published, at `/cv`, written for a senior engineer: what was built,
what it ran on, and the numbers. A second cut written for leadership — scope,
hiring, delivery, light on tools — is kept out of the repository under
`.local/cv-leadership/`, which git ignores and Next does not build. That
directory mirrors the paths its four files occupy here, and its own README says
how to put them back.

Everything that differs between cuts lives in `lib/cv.ts`: the route, the PDF,
the page title, the word on its tab. Publishing the second cut again is a row
in `cvVariants`, a `page.tsx` of five lines, a Markdown route and an MDX file.
`/cv/engineer` served the engineering cut before and now redirects, in
`next.config.ts`.

Front matter is a page's: `title`, `summary`, `updated`, no `date` and no
`draft`. Bump `updated` when the content changes; the page prints it at the
bottom. Every cut renders through `components/cv-page.tsx`.

The strip of tabs that switches between cuts is drawn only when there is more
than one, so a single published cut shows none at all and the tabs return on
their own if a second comes back. They are plain links to separate URLs, so the
switch survives a reload and works with JavaScript off.

<div align="center">
  <img src="../.github/assets/cv-light.png" width="90%" alt="The CV page, with the download menu sitting on the first heading's line">
</div>

### The download menu

It sits hard right on the first heading's line rather than in a band of its
own: it is something you do to the page, not a section of it. The menu and the
body share one CSS grid cell, so the menu can overlay that line without being
taken out of flow. It is deliberately not absolutely positioned — an absolute
box with only `right` set is sized shrink-to-fit, and a browser that resolves
that to the full column drops the menu's text onto the heading, which is
exactly what Safari did.

| Row | What it does |
| --- | --- |
| PDF | Downloads the committed file in `public/`, rendered from the print view. |
| Markdown | Downloads `/cv.md`, generated from the MDX at build. |
| Copy as Markdown | Fetches the same route and writes it to the clipboard. |

Markdown is for anyone pasting the CV into a form or an applicant tracking
system rather than reading it, and copying is the commoner case, which is why
it has its own row: a file in the downloads folder is a detour on the way to a
text box. The copy row keeps the menu open and reports `Copied` beside itself,
because a copy otherwise leaves nothing on screen to show it worked. It needs a
secure context, which is https in production and localhost in development.

The Markdown route is `force-static` and sends a `content-disposition`
filename, so it saves as `michael-parkadze-cv.md` rather than as the route
name. Because it is built from the same MDX the page renders, it cannot drift
from the page the way the committed PDF can.

The tabs and the download are `print:hidden`: a printed CV should not advertise
that another version of itself exists.

### What a CV does on paper

The screen and the page want different documents, so the `@media print` block
in `app/globals.css` rearranges rather than merely restyles.

On screen the name is a small link home and `CV` is the page's heading, which
is right for a web page and backwards for a document. In print the name becomes
the title, the `CV` heading goes — a CV does not need to announce itself — and
a contact line follows the summary: email, location, GitHub, LinkedIn. Those
are real links, so they survive as clickable annotations in the PDF. The name
deliberately is not one: a relative href would leave the PDF pointing at
whatever origin happened to print it. `Elsewhere` is hidden instead of printed,
because print strips the underline and its links would read as three bare
words with no addresses.

`@page` fixes the margins. Without it they come from whichever dialog does the
printing, and the CV runs to a third page on the wider defaults.

### Numbers

Where a figure belongs and there is not one, the draft carries `XX` rather than
an estimate. They are meant to be filled in, and they are deliberately ugly so
that no draft goes out with an invented metric on it. The published cut has
none left:

```bash
grep -n 'XX' content/pages/cv-*.mdx
```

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

### Regenerating the PDF

The page and the committed file are rendered from the same print stylesheet,
but a committed file does not update itself, so regenerate it after editing.

```bash
pnpm build && pnpm start &          # serves on :3000
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/michael-parkadze-cv.pdf" \
  http://localhost:3000/cv
```

Cmd+P on the page and "Save as PDF" gives the same two pages by hand, which is
what fixing the margins in `@page` buys.

It should come out at two pages. Check after editing, because a last page
holding nothing but a heading is worse than cutting a bullet:

```bash
pdftotext -layout public/michael-parkadze-cv.pdf - | less
```

## Social cards

`app/og/route.tsx` draws the 1200×630 image a link unfurls into on WhatsApp,
Discord, Slack and the rest, through `next/og`. Every page sends two things to
it, a title and the page's own one-line summary, via `ogImage()` in `lib/og.ts`:

```
/og?title=Four%20years%20at%20Team%20Cymru&subtitle=Arriving%20through...
```

The card leads with the name as a byline above the title, except on the home
page, where the title *is* the name. There the byline is dropped and the line
under the name is `site.tagline` instead, which is why that field exists
separately from `site.description`: the description is written for a search
result, the tagline for a card somebody glances at.

Long summaries are cut by `fit()`, which lands the cut on the end of a sentence
when one falls inside the limit and on a whole word otherwise. A fixed
character count leaves the card ending mid-sentence with no full stop, which
reads as a card that failed to load rather than one that was abridged.

To look at one, run the site and fetch the route directly:

```bash
curl "http://localhost:3000/og?title=Hello&subtitle=A%20line%20under%20it" -o card.png
```

The `og:image` URL is absolute and built from `site.url`, so the cards only
resolve once that domain does. Until then a link preview will come up blank
even though the page itself loads fine on its `.vercel.app` address.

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
components/cv-page.tsx      one CV page: head, download menu, body
components/cv-copy-markdown.tsx the clipboard row in that menu
lib/cv.ts                   everything that differs between CV cuts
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

Built for Vercel: pushes to `main` deploy to production and pull requests get
preview URLs, once the Vercel project is connected to this repository. Nothing
in the repository arranges that, and no file here can — it is a setting on the
Vercel project, under Settings → Git.
