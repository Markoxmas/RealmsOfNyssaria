import type { CharacterClassId } from '@/types/character/characterClassId'
import type { EquipmentItem } from '@/types/items/item'

/**
 * Returns whether an item can be equipped by the given class.
 * Items without classId are usable by any class.
 */
export function canEquipItemForClass(item: EquipmentItem, classId: CharacterClassId): boolean {
  return item.classId === undefined || item.classId === classId
}
