/**
 * Applies one buff amount to a stat.
 * `|amount| > 1` is a flat change; a fraction in `(-1, 1)` is a percent change.
 */
export function applyBattleStatAmount(base: number, amount: number): number {
  if (Math.abs(amount) > 1) {
    return base + amount
  }

  return base * (1 + amount)
}
