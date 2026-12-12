import type { AppThunk } from '@/app/store'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

/** Removes the item currently in an equipment slot and returns it to inventory. */
export function unequipItemFromSlot(slotId: EquipmentSlotId): AppThunk {
  return (dispatch, getState) => {
    const equipped = getState().character.character.equipment[slotId]
    if (!equipped) {
      return
    }

    dispatch(
      equipmentUnequipped({
        slotId,
        itemId: equipped.itemId,
        equipmentCustomization: equipped.equipmentCustomization,
      }),
    )
  }
}
