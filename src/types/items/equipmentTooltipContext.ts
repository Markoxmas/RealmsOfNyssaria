import type { CharacterClassId } from '@/types/character/characterClassId'
import type { Item } from '@/types/items/item'
import type { WornItem } from '@/types/items/wornItem'

/** When set (equip modal), tooltips show slot-local deltas on each item stat line. */
export type EquipmentTooltipEquipCompareContext = {
  equippedItem: WornItem | null
}

/** Character context used to evaluate equipment tooltip requirement colors. */
export type EquipmentTooltipContext = {
  classId: CharacterClassId
  level: number
  itemsById: Record<string, Item>
  equipCompare?: EquipmentTooltipEquipCompareContext
}
