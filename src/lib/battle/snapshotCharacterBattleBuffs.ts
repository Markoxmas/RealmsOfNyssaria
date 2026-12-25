import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'

/** Character-targeted buffs that should carry into the next kill. */
export function snapshotCharacterBattleBuffs(args: {
  buffs: ActiveBattleBuff[]
  endedAt: number
}): ActiveBattleBuff[] {
  return args.buffs
    .filter((buff) => buff.target === 'character' && buff.expiresAt > args.endedAt)
    .map((buff) => ({
      ...buff,
      affectedStats: buff.affectedStats.map((entry) => ({ ...entry })),
    }))
}
