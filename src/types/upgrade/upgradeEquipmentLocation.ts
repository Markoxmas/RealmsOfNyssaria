import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

/** Where the Upgrade screen is working on a piece of equipment. */
export type UpgradeEquipmentLocation =
  | { kind: 'inventory'; inventorySlotIndex: number }
  | { kind: 'equipped'; slotId: EquipmentSlotId }
