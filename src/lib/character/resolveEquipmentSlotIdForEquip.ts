import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { isEquipmentSlotId } from '@/lib/character/isEquipmentSlotId'
import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import type { EquipmentItem } from '@/types/items/item'

/** Chooses the equipment slot to use when quick-equipping from inventory. */
export function resolveEquipmentSlotIdForEquip(
  item: EquipmentItem,
  equipment: CharacterEquipment,
  classId: CharacterClassId,
  characterLevel: number,
): EquipmentSlotId | null {
  if (!canEquipItemForClass(item, classId) || !canEquipItemForLevel(item, characterLevel)) {
    return null
  }

  if (item.subtype === 'ring') {
    if (equipment.ring1 === null) {
      return 'ring1'
    }
    if (equipment.ring2 === null) {
      return 'ring2'
    }
    return 'ring1'
  }

  return isEquipmentSlotId(item.subtype) ? item.subtype : null
}