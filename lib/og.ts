/**
 * The URL of a page's social card.
 *
 * The subtitle is the page's own one-line description, the same text that goes
 * in the meta description. A card is glanced at for about as long as it takes
 * to decide whether to tap it, and a bare title rarely says enough to earn
 * that tap, so every page that has a summary sends one.
 */
export function ogImage(title: string, subtitle?: string) {
  const params = new URLSearchParams({ title });
  if (subtitle) params.set("subtitle", subtitle);
  return `/og?${params}`;
}
