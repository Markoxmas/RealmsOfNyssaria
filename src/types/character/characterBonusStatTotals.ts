import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

/** Summed bonus values per stat from equipped gear and socketed gems. */
export type CharacterBonusStatTotals = Record<CharacterBonusStatId, number>