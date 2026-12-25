import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'

/** Copies buff runtime so a resumed fight can keep modifiers independently. */
export function cloneActiveBattleBuffs(
  buffs: ActiveBattleBuff[] | undefined,
): ActiveBattleBuff[] {
  return (buffs ?? []).map((buff) => ({
    ...buff,
    affectedStats: buff.affectedStats.map((entry) => ({ ...entry })),
  }))
}
