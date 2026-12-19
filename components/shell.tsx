import type { ReactNode } from "react";

/** The single column every page is set in. One left edge, top to bottom. */
export function Shell({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[38rem] px-6">{children}</div>;
}

/**
 * A page section. On wide screens the label sits out in the left margin, so the
 * content keeps one unbroken left edge and the label annotates it rather than
 * interrupting it. Below 1024px the label stacks above the content.
 */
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
      {label ? (
        <h2 className="mb-3 text-[0.8125rem] font-normal tracking-normal text-ink-subtle lg:absolute lg:-left-36 lg:mb-0 lg:w-28 lg:pt-[0.3rem] lg:text-right">
          {label}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
