/** Scales per-kill EXP from monster tables; rate is additive (5 = +500%). */
export function applyKillExpRateBonus(baseExp: number, killExpRate: number): number {
  if (baseExp <= 0 || killExpRate === 0) {
    return baseExp
  }

  return Math.max(0, Math.floor(baseExp * (1 + killExpRate)))
}