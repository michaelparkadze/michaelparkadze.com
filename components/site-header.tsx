"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";
import { Shell } from "./shell";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="py-10">
      <Shell>
        <nav className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <Link
            href="/"
            className="no-underline hover:text-signal"
            aria-label={`${site.name}, home`}
          >
            {site.name}
          </Link>
          <ul className="flex items-baseline gap-5 text-[0.9375rem]">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "text-ink decoration-ink/40"
                        : "text-ink-muted no-underline hover:text-signal"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Shell>
    </header>
  );
}
