import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** The single column every page is set in. One left edge, top to bottom. */
export function Shell({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[38rem] px-6">{children}</div>;
}

/**
 * Anything set in the left margin on wide screens: section labels, years, and
 * the link home. Below 1024px there is no margin to use, so it stacks above the
 * content instead.
 */
const gutter =
  "mb-3 text-[0.8125rem] font-normal tracking-normal text-ink-subtle lg:absolute lg:-left-44 lg:mb-0 lg:w-36 lg:pt-[0.3rem]";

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
    <div className="relative">
      <Link
        href="/"
        className={`${gutter} block hover:text-signal lg:pt-[0.55rem]`}
      >
        {site.name}
      </Link>
      <h1 className="max-w-[34rem] text-[1.75rem] leading-tight">{title}</h1>
      {meta ? (
        <p className="mt-3 text-[0.9375rem] text-ink-subtle">{meta}</p>
      ) : null}
      {lede ? <p className="mt-4 max-w-[34rem] text-ink-muted">{lede}</p> : null}
    </div>
  );
}

export function Section({
  label,
  id,
  children,
}: {
  label?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative mt-14 first:mt-0">
      {label ? <h2 className={gutter}>{label}</h2> : null}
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
