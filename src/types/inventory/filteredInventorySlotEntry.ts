import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** A filled inventory slot with its real bag index (for tooltips and equip actions). */
export type FilteredInventorySlotEntry = {
  inventorySlotIndex: number
  slot: NonNullable<InventorySlot>
}