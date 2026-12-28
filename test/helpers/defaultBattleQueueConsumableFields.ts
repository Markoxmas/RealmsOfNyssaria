import { defaultAutoUseThresholdPercent } from '@/features/settings/settingsSlice'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

const emptyInventorySlots: InventorySlot[] = []

/** Default consumable snapshot for combat queue tests. */
export function defaultBattleQueueConsumableFields() {
  return {
    consumableLoadout: createDefaultConsumableLoadout(),
    autoUseHpThresholdPercent: defaultAutoUseThresholdPercent,
    autoUseResourceThresholdPercent: defaultAutoUseThresholdPercent,
    inventorySlots: emptyInventorySlots,
  }
}