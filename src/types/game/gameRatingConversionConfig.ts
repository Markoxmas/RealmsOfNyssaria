import type { CharacterRatingStatId } from '@/types/character/characterRatingStatId'

/** Rating points required for +1% on the mapped combat stat (`30` haste → 1% attack speed). */
export type GameRatingPerPercentConfig = Record<CharacterRatingStatId, number>