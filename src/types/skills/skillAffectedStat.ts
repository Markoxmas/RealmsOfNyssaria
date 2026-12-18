import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

export type SkillAffectedStat = {
  stat: CharacterBonusStatId
  /**
   * Flat bonus when |amount| > 1 (or < -1 for debuff).
   * Fractional between -1 and 1 (exclusive of ±1) = percent change on that stat.
   */
  amount: number
}