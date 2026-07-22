import type { InventoryFilledSlot } from '@/types/inventory/inventoryFilledSlot'

/**
 * Contents of a single inventory slot.
 * `null` means empty.
 */
export type InventorySlot = InventoryFilledSlot | null
