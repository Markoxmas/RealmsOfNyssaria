import type { CharacterClassId } from '@/types/character/characterClassId'
import type { Item } from '@/types/items/item'

/** Character context used to evaluate equipment tooltip requirement colors. */
export type EquipmentTooltipContext = {
  classId: CharacterClassId
  level: number
  itemsById: Record<string, Item>
}
