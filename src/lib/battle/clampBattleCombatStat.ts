import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

const unitIntervalStats: ReadonlySet<CharacterBonusStatId> = new Set([
  'critRate',
  'absorb',
  'bloodsuck',
])

/** Keeps a buffed combat stat inside a usable range. */
export function clampBattleCombatStat(stat: CharacterBonusStatId, value: number): number {
  if (unitIntervalStats.has(stat)) {
    return Math.min(1, Math.max(0, value))
  }

  if (stat === 'critDamage') {
    return Math.max(0, value)
  }

  return Math.max(0, value)
}
