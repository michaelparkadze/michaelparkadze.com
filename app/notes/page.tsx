import type { Metadata } from "next";
import { PageTop, Shell, TitleList } from "@/components/shell";
import { collections } from "@/lib/collections";
import { getNotes } from "@/lib/content";
import { indexMetadata } from "@/lib/entry-meta";

export const metadata: Metadata = indexMetadata("notes");

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <Shell>
      <PageTop title={collections.notes.title} lede={collections.notes.lede} />

      {notes.length === 0 ? (
        <p className="mt-12 max-w-[34rem] text-ink-muted">
          Nothing here yet.
        </p>
      ) : (
        <div className="mt-12">
          {/* The same list as the home page, so the two cannot drift apart. */}
          <TitleList
            items={notes.map((note) => ({
              href: `/notes/${note.slug}`,
              title: note.title,
            }))}
          />
        </div>
      )}
    </Shell>
  );
}
