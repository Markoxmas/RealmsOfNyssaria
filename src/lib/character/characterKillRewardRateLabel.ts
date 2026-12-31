import type { CharacterKillRewardRateId } from '@/types/character/characterKillRewardRateId'

const labels: Record<CharacterKillRewardRateId, string> = {
  killExpRate: 'Kill EXP',
  killGoldRate: 'Kill gold',
}

export function characterKillRewardRateLabel(stat: CharacterKillRewardRateId): string {
  return labels[stat]
}