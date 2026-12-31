import type { CharacterKillRewardRateId } from '@/types/character/characterKillRewardRateId'

/** Summed kill reward rate bonuses from buffs and other sources. */
export type CharacterKillRewardRateTotals = Record<CharacterKillRewardRateId, number>