import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'

/** Total EXP to grant for multiple monster kills at the character's kill EXP rate. */
export function computeKillExpRewardAmount(
  expPerKill: number,
  killCount: number,
  killExpRate: number,
): number {
  if (killCount <= 0 || expPerKill <= 0) {
    return 0
  }

  const perKill = applyKillExpRateBonus(expPerKill, killExpRate)
  return perKill * killCount
}