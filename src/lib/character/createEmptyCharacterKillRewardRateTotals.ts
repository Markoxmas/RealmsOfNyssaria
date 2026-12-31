import type { CharacterKillRewardRateTotals } from '@/types/character/characterKillRewardRateTotals'

export function createEmptyCharacterKillRewardRateTotals(): CharacterKillRewardRateTotals {
  return {
    killExpRate: 0,
    killGoldRate: 0,
  }
}