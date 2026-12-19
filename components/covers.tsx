import { covers } from "@/lib/site";

/** The guitar covers, side by side, playable in place. */
export function Covers() {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {covers.map((cover) => (
        <li key={cover.id}>
          <div className="aspect-video overflow-hidden rounded-[3px] bg-paper-sunk">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${cover.id}`}
              title={`${cover.artist}, ${cover.song}, guitar cover`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <p className="mt-2 text-[0.875rem] text-ink-subtle">
            {cover.artist}, {cover.song}
          </p>
        </li>
      ))}
    </ul>
  );
}
