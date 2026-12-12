import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'

/** Occupied inventory slot holding a stack of one item. */
export type InventoryFilledSlot = {
  itemId: string
  amount: number
  /** Per-piece sockets and enchantment when this stack is equipment (amount is always 1). */
  equipmentCustomization?: EquipmentInstanceCustomization
}
