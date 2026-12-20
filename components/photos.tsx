import Image from "next/image";
import type { ReactNode } from "react";

/**
 * A handful of photographs, as prints dropped on a table: they lean
 * alternately, scroll sideways, and break out of the text column.
 *
 * In MDX:
 *   <Photos>
 *     <Photo src="/images/team-cymru/offsite.jpg" alt="" caption="Offsite" />
 *   </Photos>
 */
export function Photos({ children }: { children: ReactNode }) {
  return (
    <div className="polaroid-strip not-prose -mx-6 my-8 overflow-x-auto overflow-y-hidden [scroll-snap-type:x_mandatory]">
      <ul className="flex items-center gap-5 px-6 py-6">{children}</ul>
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
    <li className="polaroid-item shrink-0 snap-start">
      <div className="polaroid">
        <div className="polaroid-window h-[180px] w-[180px]">
          {src ? (
            <Image
              src={src}
              alt={alt}
              width={360}
              height={360}
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>

        {caption ? (
          <div className="absolute inset-x-3 bottom-2 flex h-8 items-center justify-center">
            <span className="polaroid-caption">{caption}</span>
          </div>
        ) : null}

        {/* Two specks of wear, so the card is not perfectly clean. */}
        <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 rounded-full bg-gradient-to-br from-transparent via-gray-300/20 to-gray-400/30 opacity-60" />
        <span className="pointer-events-none absolute bottom-14 left-2 h-2 w-2 rounded-full bg-gradient-to-tl from-transparent via-gray-300/15 to-gray-400/25 opacity-40" />
      </div>
    </li>
  );
}
