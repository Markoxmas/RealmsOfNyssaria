/** Builds the public URL for an item icon name from items config (always .png). */
export function itemIconUrl(icon: string): string {
  return `/assets/items/${icon}.png`
}
