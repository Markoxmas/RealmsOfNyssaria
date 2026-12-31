import { parseCharacterItemStatBonusList } from '@/lib/items/parseCharacterItemStatBonusList'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'

/**
 * Parses enchantment `stats` arrays: each entry is one `{ statId: value }` object.
 * @deprecated Use {@link parseCharacterItemStatBonusList}.
 */
export function parseCharacterStatBonusList(value: unknown): CharacterItemStatBonus[] | null {
  return parseCharacterItemStatBonusList(value)
}