import type { EquipmentItem } from '@/types/items/item'

/** Occupied equipment slot holding one equipped runtime item. */
export type EquipmentFilledSlot = {
  item: EquipmentItem
}