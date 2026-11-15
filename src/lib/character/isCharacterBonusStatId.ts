import { characterBonusStatIds } from '@/lib/character/characterBonusStatIds'
import type { CharacterBonusStatId } from '@/types/character/characterBonusStatId'

const ids: ReadonlySet<string> = new Set(characterBonusStatIds)

export function isCharacterBonusStatId(value: unknown): value is CharacterBonusStatId {
  return typeof value === 'string' && ids.has(value)
}