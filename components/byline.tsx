import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** Author and date under a note's title. */
export function Byline({ date }: { date: ReactNode }) {
  return (
    <div className="mt-4 flex items-center gap-2.5 text-[0.9375rem] text-ink-subtle">
      <Image
        src="/michael.jpg"
        alt=""
        width={26}
        height={26}
        className="rounded-full"
      />
      <span className="text-ink-muted">{site.name}</span>
      <span>{date}</span>
    </div>
  );
}
