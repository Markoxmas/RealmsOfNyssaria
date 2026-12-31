import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'
import type { CharacterRatingStatId } from '@/types/character/characterRatingStatId'

/** Direct combat/attribute bonuses allowed on equipment, gems, and enchantments. */
export type CharacterDirectItemStatId = Extract<
  CharacterBonusStatId,
  'str' | 'sta' | 'dex' | 'int' | 'atk' | 'def' | 'travelSpeed'
>

/** Any stat key items may grant (flat bonuses or secondary ratings). */
export type CharacterItemStatId = CharacterDirectItemStatId | CharacterRatingStatId