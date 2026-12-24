import type { ReactNode } from "react";

/*
 * Compiled by `pnpm dev`: app/globals.css after Tailwind, and the three
 * next/font families. Elyx does not run Tailwind, so it reads the dev server's
 * output. If .next has been deleted, run `pnpm dev` and open the home page.
 * elyx.json lists the same four files, because .next is gitignored.
 */
import "../.next/dev/static/chunks/[next]_internal_font_google_instrument_sans_4449849d_module_css_bad6b30c._.single.css";
import "../.next/dev/static/chunks/[next]_internal_font_google_jetbrains_mono_6b11738f_module_css_bad6b30c._.single.css";
import "../.next/dev/static/chunks/[next]_internal_font_google_caveat_c640a7d2_module_css_bad6b30c._.single.css";
import "../.next/dev/static/chunks/app_globals_css_bad6b30c._.single.css";
import "./root.css";

/**
 * Wraps every component Elyx renders, with the styles app/layout.tsx gives
 * every page. The site itself never imports it. Light and dark need nothing
 * here: the stylesheet follows prefers-color-scheme, which Elyx sets.
 */
export function ElyxRoot({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
