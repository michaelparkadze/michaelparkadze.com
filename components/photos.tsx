"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type PhotoProps = {
  src?: string;
  alt?: string;
  caption?: string;
  /**
   * Which part of a tall or wide photograph to keep when it is cropped into
   * the square frame. Centre by default; "top" saves heads in a tall shot.
   */
  focus?: "top" | "center" | "bottom";
  /**
   * Render the print in a wide frame rather than a square one, keeping the
   * whole of a landscape photograph. A square frame covers a 16:9 picture by
   * taking about a fifth off each end, which cuts out whoever is standing at
   * the edge of a group.
   */
  wide?: boolean;
};

const focusClass = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
} as const;

/**
 * A handful of photographs, as prints dropped on a table: they lean
 * alternately and break out of the text column to the full width of the
 * window. They sit in a row when they fit and scroll sideways when they do
 * not. Clicking one opens it whole.
 *
 * In MDX:
 *   <Photos>
 *     <Photo src="/images/team-cymru/offsite.jpg" alt="" caption="Offsite" />
 *   </Photos>
 */
export function Photos({ children }: { children: ReactNode }) {
  const photos = Children.toArray(children)
    .filter(isValidElement<PhotoProps>)
    .map((child) => child.props);

  /** Index of the photograph being viewed, or null when nothing is open. */
  const [open, setOpen] = useState<number | null>(null);

  // Only a photograph with a file behind it can be opened.
  const openable = photos.map((photo) => Boolean(photo.src));

  const step = (direction: 1 | -1) => {
    setOpen((current) => {
      if (current === null) return current;
      // Walk past any empty frames rather than opening a blank viewer.
      for (let i = 1; i <= photos.length; i++) {
        const next =
          (current + direction * i + photos.length * i) % photos.length;
        if (openable[next]) return next;
      }
      return current;
    });
  };

  return (
    <>
      <div className="polaroid-strip not-prose">
        <ul className="polaroid-row">
          {photos.map((photo, index) => (
            <li key={photo.src ?? index} className="polaroid-item">
              <PolaroidCard
                photo={photo}
                onOpen={photo.src ? () => setOpen(index) : undefined}
              />
            </li>
          ))}
        </ul>
      </div>

      {open !== null && photos[open].src ? (
        <Lightbox
          photo={photos[open]}
          hasOthers={openable.filter(Boolean).length > 1}
          onClose={() => setOpen(null)}
          onStep={step}
        />
      ) : null}
    </>
  );
}

/**
 * Declares one photograph. It renders nothing itself: Photos reads its props
 * so that the gallery knows every picture it holds.
 */
export const Photo: (props: PhotoProps) => null = () => null;

function PolaroidCard({
  photo,
  onOpen,
}: {
  photo: PhotoProps;
  onOpen?: () => void;
}) {
  const { src, alt = "", caption, focus = "center", wide = false } = photo;

  const card = (
    <div className="polaroid">
      <div
        className={`polaroid-window h-[180px] ${wide ? "w-[320px]" : "w-[180px]"}`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={wide ? 640 : 360}
            height={360}
            className={`h-full w-full object-cover ${focusClass[focus]}`}
          />
        ) : null}
      </div>

      {caption ? (
        <div className="absolute inset-x-3 bottom-2 flex min-h-8 items-center justify-center">
          <span className="polaroid-caption">{caption}</span>
        </div>
      ) : null}

      {/* Two specks of wear, so the card is not perfectly clean. */}
      <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 rounded-full bg-gradient-to-br from-transparent via-gray-300/20 to-gray-400/30 opacity-60" />
      <span className="pointer-events-none absolute bottom-14 left-2 h-2 w-2 rounded-full bg-gradient-to-tl from-transparent via-gray-300/15 to-gray-400/25 opacity-40" />
    </div>
  );

  if (!onOpen) return card;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={caption ? `Open photograph: ${caption}` : "Open photograph"}
      className="block cursor-pointer rounded-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
    >
      {card}
    </button>
  );
}

/** The whole photograph, over the page, uncropped. */
function Lightbox({
  photo,
  hasOthers,
  onClose,
  onStep,
}: {
  photo: PhotoProps;
  hasOthers: boolean;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    document.addEventListener("keydown", onKey);

    // Hold the page still while the viewer is over it.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onStep]);

  // Rendered on body, so no ancestor's clipping or stacking can hold it.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption ?? "Photograph"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/95 p-4 backdrop-blur-[2px]"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-[1.5rem] leading-none text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        &times;
      </button>

      {hasOthers ? (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous photograph"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-[2rem] leading-none text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            &lsaquo;
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onStep(1);
            }}
            aria-label="Next photograph"
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-[2rem] leading-none text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            &rsaquo;
          </button>
        </>
      ) : null}

      {/* object-contain, so the picture is shown whole rather than cropped
          to the square the thumbnail uses. A plain img, because the viewer
          shows the original at whatever shape it happens to be and next/image
          needs the dimensions up front. It is only fetched once somebody
          opens a photograph. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt ?? ""}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[85vh] max-w-[92vw] object-contain"
      />

      {photo.caption ? (
        <p className="text-[0.9375rem] text-white/80">{photo.caption}</p>
      ) : null}
    </div>,
    document.body,
  );
}
