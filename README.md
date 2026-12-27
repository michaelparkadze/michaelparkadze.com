<div align="center">

# michaelparkadze.com

**My corner of the internet.**

[michaelparkadze.com](https://michaelparkadze.com)&nbsp; ·&nbsp;
[Blog](https://michaelparkadze.com/blog)&nbsp; ·&nbsp;
[Notes](https://michaelparkadze.com/notes)&nbsp; ·&nbsp;
[CV](https://michaelparkadze.com/cv)

<img src=".github/assets/home-light.png" width="49%" alt="The home page in light mode">
<img src=".github/assets/home-dark.png" width="49%" alt="The same page in dark mode">

</div>

I'm Michael. I'm an engineer and a founder, I live in Tel Aviv, and this is the
site where I keep the things I would otherwise lose: a few posts about jobs
I've had, notes I rewrite whenever I change my mind, and a CV that is out of
date roughly a week after I touch it.

It is one column of text. There is no theme toggle, because your computer
already knows whether it is night. There are no analytics, no cookie banner, no
newsletter popup and nothing at all to accept or dismiss. Nobody is counting
you. If a page is slow, it is because I wrote too much.

## What's on it

**Blog.** Dated pieces, written once and then left alone, mostly about places
I have worked and the things I got wrong while I was there.

**Notes.** Pages I keep up to date instead of republishing: what I use, what I
believe, what I would install again on a new Mac. They carry no dates, because
a date on something I rewrite every few months tells you nothing you can use.

**CV.** Written to be read on a screen and to print properly, which turn out to
be two different documents, and most of the fiddly work on this site went into
making one page do both.

## Running it

```bash
pnpm install
pnpm dev
```

That is the whole setup. Posts and notes are Markdown files in `content/`, so
writing something is adding a file, and the file name becomes the URL.

## Taking it for yourself

You are welcome to. It is a small site and most of it is content rather than
code, so the useful part is probably the layout and the print stylesheet rather
than anything you would call a framework.

[**docs/how-it-works.md**](docs/how-it-works.md) has the build notes: how the
two collections work, the photo galleries, how the CV prints, how to regenerate
its PDF, and a warning about re-running `shadcn init` on a project that has
already been styled.

Swap out `lib/site.ts`, empty `content/`, and the rest should follow. There is
no licence file yet, so the code is mine by default — open an issue if you want
that changed and I will put a proper one on it.
