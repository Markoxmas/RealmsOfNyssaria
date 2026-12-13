import type { EquipmentItem } from '@/types/items/item'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

/** One equipment piece available to choose on the Upgrade screen. */
export type UpgradeEquipmentEntry = {
  location: UpgradeEquipmentLocation
  itemId: string
  amount: number
  item: EquipmentItem
}
