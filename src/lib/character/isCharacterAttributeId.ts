import type { CharacterAttributeId } from '@/types/character/characterAttributeId'

const characterAttributeIds: ReadonlySet<string> = new Set<CharacterAttributeId>([
  'str',
  'sta',
  'int',
  'dex',
])

export function isCharacterAttributeId(value: unknown): value is CharacterAttributeId {
  return typeof value === 'string' && characterAttributeIds.has(value)
}