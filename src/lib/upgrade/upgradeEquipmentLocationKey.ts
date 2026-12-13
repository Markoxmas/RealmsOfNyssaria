import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

export function upgradeEquipmentLocationKey(location: UpgradeEquipmentLocation): string {
  if (location.kind === 'inventory') {
    return `inventory:${location.inventorySlotIndex}`
  }

  return `equipped:${location.slotId}`
}
