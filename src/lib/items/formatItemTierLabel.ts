/** Full tier label for tooltips. Tier 0 is hidden. */
export function formatItemTierLabel(tier: number): string | null {
  if (tier <= 0) {
    return null
  }

  return `Tier ${tier}`
}
