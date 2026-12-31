/** Scales rolled per-kill gold; rate is additive (5 = +500%). */
export function applyKillGoldRateBonus(rolledGold: number, killGoldRate: number): number {
  if (rolledGold <= 0 || killGoldRate === 0) {
    return rolledGold
  }

  return Math.max(0, Math.floor(rolledGold * (1 + killGoldRate)))
}