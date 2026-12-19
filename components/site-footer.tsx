import { site } from "@/lib/site";
import { Shell } from "./shell";

const elsewhere = [
  { href: site.links.github, label: "GitHub" },
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: site.links.gridline, label: "Gridline" },
  { href: "/feed.xml", label: "RSS" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule py-8 text-[0.875rem] text-ink-muted">
      <Shell>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            {elsewhere.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </footer>
  );
}
