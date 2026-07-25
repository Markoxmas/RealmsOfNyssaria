/** Short badge label for inventory slots. Tier 0 is hidden. */
export function formatItemTierBadge(tier: number): string | null {
  if (tier <= 0) {
    return null
  }

  return `T${tier}`
}
