/** Caps crit rate and attack speed bonuses at 100%. */
export function clampCharacterRateStat(value: number): number {
  return Math.min(1, Math.max(0, value))
}