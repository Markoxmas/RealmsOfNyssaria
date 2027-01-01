import { characterPageTabIds, type CharacterPageTabId } from '@/types/character/characterPageTabId'

export function parseCharacterPageTab(value: string | null | undefined): CharacterPageTabId {
  if (value && (characterPageTabIds as readonly string[]).includes(value)) {
    return value as CharacterPageTabId
  }

  return 'character'
}