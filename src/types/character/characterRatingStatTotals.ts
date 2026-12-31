import type { CharacterRatingStatId } from '@/types/character/characterRatingStatId'

/** Summed rating points from worn gear, gems, and enchantments. */
export type CharacterRatingStatTotals = Record<CharacterRatingStatId, number>