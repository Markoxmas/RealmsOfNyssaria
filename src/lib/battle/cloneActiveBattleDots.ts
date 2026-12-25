import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'

/** Copies DoT runtime so a resumed fight can keep ticking independently. */
export function cloneActiveBattleDots(dots: ActiveBattleDot[] | undefined): ActiveBattleDot[] {
  return (dots ?? []).map((dot) => ({ ...dot }))
}
