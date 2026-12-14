import type { WornItem } from '@/types/items/wornItem'

/** Occupied equipment slot holding one equipped runtime item. */
export type EquipmentFilledSlot = {
  item: WornItem
}