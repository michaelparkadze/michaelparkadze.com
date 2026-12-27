"use client";

import { useState } from "react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

/**
 * Copy the CV as Markdown rather than downloading it. Pasting into an
 * application form or a tracking system is the common case, and a file in the
 * downloads folder is a detour on the way there.
 *
 * The row does not close the menu on click: a copy leaves nothing on screen to
 * show it worked, so the note beside the label does that instead, and a
 * failure says so rather than looking like a copy that quietly did nothing.
 *
 * `navigator.clipboard` needs a secure context, which is https in production
 * and localhost in development. Anywhere else the catch runs.
 */
export function CvCopyMarkdown({ href }: { href: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const note =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? "Copy failed"
        : "To paste";

  return (
    <DropdownMenuItem
      closeOnClick={false}
      onClick={async () => {
        try {
          const response = await fetch(href);
          if (!response.ok) throw new Error(String(response.status));
          await navigator.clipboard.writeText(await response.text());
          setState("copied");
        } catch {
          setState("failed");
        }
        window.setTimeout(() => setState("idle"), 2000);
      }}
    >
      Copy as Markdown
      <span className="text-[0.8125rem] text-ink-subtle">{note}</span>
    </DropdownMenuItem>
  );
}
