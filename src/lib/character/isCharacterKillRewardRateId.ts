import type { CharacterKillRewardRateId } from '@/types/character/characterKillRewardRateId'

const killRewardRateIds: CharacterKillRewardRateId[] = ['killExpRate', 'killGoldRate']

export function isCharacterKillRewardRateId(value: unknown): value is CharacterKillRewardRateId {
  return typeof value === 'string' && killRewardRateIds.includes(value as CharacterKillRewardRateId)
}