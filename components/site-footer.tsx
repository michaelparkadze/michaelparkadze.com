import { Shell } from "./shell";

export function SiteFooter() {
  return (
    <footer className="mt-28 py-10 text-[0.875rem] text-ink-subtle">
      <Shell>
        <div className="flex items-baseline justify-between gap-6">
          <a href="/feed.xml">RSS</a>
          <p>{new Date().getFullYear()}</p>
        </div>
      </Shell>
    </footer>
  );
}
