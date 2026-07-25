import type { CharacterClassId } from '@/types/character/characterClassId'

const characterClassIds: ReadonlySet<string> = new Set<CharacterClassId>([
  'warrior',
  'mage',
  'ranger',
])

export function isCharacterClassId(value: unknown): value is CharacterClassId {
  return typeof value === 'string' && characterClassIds.has(value)
}
