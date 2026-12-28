import { defaultCharacterClassIds } from '@/config/default/loaders/classes'
import type { CharacterClassId } from '@/types/character/characterClassId'

export function isCharacterClassId(value: unknown): value is CharacterClassId {
  return typeof value === 'string' && defaultCharacterClassIds.has(value)
}