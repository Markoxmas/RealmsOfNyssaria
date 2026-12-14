import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

/** Top row: jewelry (above the side columns; corners empty). */
export const equipmentTopSlotIds: EquipmentSlotId[] = ['necklace', 'ring1', 'ring2']

/** Left column (starts one row below jewelry). */
export const equipmentLeftSlotIds: EquipmentSlotId[] = ['head', 'shoulder', 'cloak', 'trinket']

/** Right column (starts one row below jewelry). */
export const equipmentRightSlotIds: EquipmentSlotId[] = ['chest', 'hands', 'legs', 'shoes']

/** Bottom row: weapons (below the side columns; corners empty). */
export const equipmentBottomSlotIds: EquipmentSlotId[] = ['mainHand', 'offHand']

/** Center slot on the character screen (wings only). */
export const equipmentWingsSlotId: EquipmentSlotId = 'wings'

/** All equipment slots (used to initialize empty equipment). */
export const equipmentSlotIds: EquipmentSlotId[] = [
  equipmentWingsSlotId,
  ...equipmentTopSlotIds,
  ...equipmentLeftSlotIds,
  ...equipmentRightSlotIds,
  ...equipmentBottomSlotIds,
]
