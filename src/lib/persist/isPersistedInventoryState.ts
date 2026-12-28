import type { PersistedInventoryState } from '@/types/persist/persistedState'

export function isPersistedInventoryState(value: unknown): value is PersistedInventoryState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const inventory = value as Record<string, unknown>
  return (
    typeof inventory.gold === 'number' &&
    Number.isInteger(inventory.gold) &&
    inventory.gold >= 0 &&
    Array.isArray(inventory.slots)
  )
}