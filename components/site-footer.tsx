import Link from "next/link";
import { Shell } from "./shell";

export function SiteFooter() {
  return (
    <footer className="mt-28 py-10 text-[0.875rem] text-ink-subtle">
      <Shell>
        <div className="flex items-baseline justify-between gap-6">
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <li>
              <Link href="/cv">CV</Link>
            </li>
            <li>
              <a href="/feed.xml">RSS</a>
            </li>
          </ul>
          <p>{new Date().getFullYear()}</p>
        </div>
      </Shell>
    </footer>
  );
}
