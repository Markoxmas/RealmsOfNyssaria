import { isPersistedCharacter } from '@/lib/persist/isPersistedCharacter'
import type { PersistedCharacterState } from '@/types/persist/persistedState'

export function isPersistedCharacterState(value: unknown): value is PersistedCharacterState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const characterState = value as Record<string, unknown>
  return isPersistedCharacter(characterState.character)
}