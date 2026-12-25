import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'

/** True when any DoT still has ticks left to resolve. */
export function hasPendingBattleDotTicks(dots: ActiveBattleDot[]): boolean {
  return dots.some((dot) => dot.nextTickIndex <= dot.tickCount)
}
