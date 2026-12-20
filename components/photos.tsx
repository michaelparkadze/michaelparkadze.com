import Image from "next/image";
import type { ReactNode } from "react";

/**
 * A row of photographs that scrolls sideways and breaks out of the text column.
 * Used inside MDX: <Photos><Photo src="..." alt="..." caption="..." /></Photos>
 *
 * A Photo with no src renders an empty frame, which is how a gallery waits for
 * its pictures without the page looking broken.
 */
export function Photos({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-10 -mx-6">
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
        {children}
      </ul>
    </div>
  );
}

export function Photo({
  src,
  alt = "",
  caption,
}: {
  src?: string;
  alt?: string;
  caption?: string;
}) {
  return (
    <li className="w-[11.5rem] shrink-0 snap-start">
      <div className="aspect-square overflow-hidden rounded-[3px] border border-rule bg-paper-sunk">
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={368}
            height={368}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>
      {caption ? (
        <p className="mt-2 text-[0.8125rem] leading-snug text-ink-subtle">
          {caption}
        </p>
      ) : null}
    </li>
  );
}
