import type { CharacterStatBonus } from '@/types/character/characterStatBonus'

export function isPersistedCharacterStatBonus(value: unknown): value is CharacterStatBonus {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const bonus = value as Record<string, unknown>
  return typeof bonus.stat === 'string' && typeof bonus.value === 'number' && Number.isFinite(bonus.value)
}