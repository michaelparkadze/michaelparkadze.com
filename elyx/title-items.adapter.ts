type TitleItem = { href: string; title: string };

/**
 * The items of a TitleList, from one line of text a designer can edit. Items
 * are separated by semicolons, because the real titles contain commas. Each
 * item is its title, then `|` and the note's slug, so the links match the
 * files in content/notes.
 */
export function titleItems({
  titles = "Deadlines, process and people|deadlines; Setting up a new Mac|new-mac; Things I believe|things-i-believe; Things I can't live without|things-i-cant-live-without",
}: {
  titles?: string;
} = {}): TitleItem[] {
  return titles
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item, index) => {
      const [title, slug] = item.split("|").map((part) => part.trim());
      return { href: `/notes/${slug || index + 1}`, title };
    });
}
