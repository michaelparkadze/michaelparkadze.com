import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryArticle } from "@/components/entry-article";
import { getNote, getNotes } from "@/lib/content";
import { entryMetadata } from "@/lib/entry-meta";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  return entryMetadata("notes", slug);
}

export default async function NotePage({ params }: Params) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  return <EntryArticle collection="notes" entry={note} />;
}
