import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function upgradeEquipmentLocationsEqual(
  left: UpgradeEquipmentLocation | null,
  right: UpgradeEquipmentLocation | null,
): boolean {
  if (left === null || right === null) {
    return left === right
  }

  if (left.kind === 'inventory' && right.kind === 'inventory') {
    return left.inventorySlotIndex === right.inventorySlotIndex
  }

  if (left.kind === 'equipped' && right.kind === 'equipped') {
    return left.slotId === right.slotId
  }

  return false
}
