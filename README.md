# michaelparkadze.com

Personal site: notes, CV, and consulting. Next.js on the App Router, Tailwind v4,
Markdown content on disk, deployed on Vercel.

## Running it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build, must pass before pushing
```

## Writing a note

Notes are MDX files in `content/notes`. The file name becomes the URL, so
`content/notes/why-pnpm-workspaces.mdx` is served at `/notes/why-pnpm-workspaces`.

```bash
cp content/notes/_template.mdx content/notes/my-new-note.mdx
```

Front matter:

| Field     | Required | Notes                                                        |
| --------- | -------- | ------------------------------------------------------------ |
| `title`   | yes      | Shown as the page heading and the `<title>`.                   |
| `summary` | yes      | One sentence, used on the index, in RSS, and in search results. |
| `date`    | yes      | `YYYY-MM-DD`. Sorts the index and sets the RSS date.           |
| `updated` | no       | `YYYY-MM-DD`, shown under the title when present.              |
| `draft`   | no       | `true` keeps it on localhost only.                             |
| `tags`    | no       | A list. Stored but not yet surfaced in the design.             |

Files starting with `_` are ignored, which is why the template never appears.

The index page, the RSS feed, and the sitemap all read the same directory, so a
new file needs no other change. Push to `main` and Vercel rebuilds.

## Editing the CV and consulting pages

Both are Markdown too, in `content/pages`:

- `content/pages/cv.mdx`
- `content/pages/consulting.mdx`

They use the same front matter minus `date` and `draft`. Bump `updated` when the
content changes; the CV page prints it at the bottom.

## Layout of the code

```
app/                 routes, one directory per page
  og/route.tsx       social card images, /og?title=...
  feed.xml/route.ts  RSS 2.0
components/shell.tsx the single column, and the margin-label Section
lib/content.ts       reads and sorts the Markdown
lib/mdx.ts           Markdown to React, with code highlighting
lib/site.ts          name, URL, email, outbound links
app/globals.css      design tokens, base styles, prose styles
```

Light and dark follow the operating system through `prefers-color-scheme`.
There is no theme toggle, and no JavaScript involved in the choice.

## Deployment

Pushes to `main` deploy to production on Vercel. Pull requests get preview URLs.
