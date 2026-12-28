import { defaultItemsById } from '@/config/default/loaders/items'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import { isPersistedInventoryFilledSlot } from '@/lib/persist/isPersistedInventoryFilledSlot'
import { cloneItem } from '@/lib/items/cloneItem'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { PersistedInventoryState } from '@/types/persist/persistedState'

function sanitizeGold(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
    return 0
  }

  return value
}

/** Restores inventory gold and slots; drops unknown config ids and invalid stacks. */
export function sanitizePersistedInventory(value: unknown): PersistedInventoryState | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }

  const record = value as Record<string, unknown>
  const rawSlots = record.slots
  if (!Array.isArray(rawSlots)) {
    return undefined
  }

  const slots: InventorySlot[] = Array.from({ length: inventorySlotCount }, () => null)

  for (let index = 0; index < Math.min(rawSlots.length, inventorySlotCount); index += 1) {
    const rawSlot = rawSlots[index]
    if (rawSlot === null) {
      continue
    }

    if (!isPersistedInventoryFilledSlot(rawSlot)) {
      continue
    }

    if (defaultItemsById[rawSlot.item.id] === undefined) {
      continue
    }

    const item = cloneItem(rawSlot.item)
    const maxStack = getItemMaxStack(item)
    const amount = Math.min(maxStack, rawSlot.amount)

    slots[index] = { item, amount }
  }

  return {
    gold: sanitizeGold(record.gold),
    slots,
  }
}