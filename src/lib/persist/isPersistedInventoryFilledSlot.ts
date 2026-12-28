import { isPersistedItem } from '@/lib/persist/isPersistedItem'
import type { InventoryFilledSlot } from '@/types/inventory/inventoryFilledSlot'

export function isPersistedInventoryFilledSlot(value: unknown): value is InventoryFilledSlot {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const slot = value as Record<string, unknown>
  return (
    isPersistedItem(slot.item) &&
    typeof slot.amount === 'number' &&
    Number.isInteger(slot.amount) &&
    slot.amount > 0
  )
}