import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** The single column every page is set in. One left edge, top to bottom. */
export function Shell({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[38rem] px-6">{children}</div>;
}

/** Section labels, years, and the link home. All of them sit above their
 * content at every width, so the column has one left edge and nothing hangs
 * off the side of it. */
const label =
  "mb-3 text-[0.8125rem] font-normal tracking-normal text-ink-subtle";

/**
 * The top of a page other than the home page. The way back is a link in the
 * margin rather than a bar across the top, so nothing sits above the writing.
 */
export function PageTop({
  title,
  lede,
  meta,
}: {
  title: string;
  lede?: string;
  meta?: ReactNode;
}) {
  return (
    <div>
      <Link href="/" className={`${label} block hover:text-signal`}>
        {site.name}
      </Link>
      <h1 className="max-w-[34rem] text-[1.75rem] leading-tight">{title}</h1>
      {meta ? <div className="text-[0.9375rem] text-ink-subtle">{meta}</div> : null}
      {lede ? <p className="mt-4 max-w-[34rem] text-ink-muted">{lede}</p> : null}
    </div>
  );
}

export function Section({
  label: sectionLabel,
  id,
  children,
}: {
  label?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-14 first:mt-0">
      {sectionLabel ? <h2 className={label}>{sectionLabel}</h2> : null}
      {children}
    </section>
  );
}

/** A row in a list of notes: title on the left, date on the right, one rule. */
export function Row({
  href,
  title,
  meta,
  note,
}: {
  href: string;
  title: string;
  meta?: string;
  note?: string;
}) {
  return (
    <li className="border-b border-rule py-3 first:pt-0">
      <div className="flex items-baseline justify-between gap-4">
        <Link href={href} className="no-underline hover:text-signal">
          {title}
        </Link>
        {meta ? (
          <span className="shrink-0 text-[0.875rem] text-ink-subtle">{meta}</span>
        ) : null}
      </div>
      {note ? (
        <p className="mt-1 max-w-[34rem] text-[0.9375rem] text-ink-muted">{note}</p>
      ) : null}
    </li>
  );
}

/**
 * A set of titles in two columns and nothing else: no dates, no summaries.
 * A note is either current or it gets rewritten, so there is no date worth
 * printing beside one, and the subject in the title is the whole entry. One
 * column on a phone, where two would leave both too narrow to read.
 */
export function TitleList({
  items,
}: {
  items: readonly { href: string; title: string }[];
}) {
  return (
    <ul className="columns-1 gap-x-10 sm:columns-2">
      {items.map((item) => (
        <li key={item.href} className="mb-2 break-inside-avoid">
          <Link href={item.href}>{item.title}</Link>
        </li>
      ))}
    </ul>
  );
}
