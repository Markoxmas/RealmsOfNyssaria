import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { ConsumableResourceId } from '@/types/items/consumableResourceId'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'

export function buildBattleConsumableSimState(args: {
  loadout: ConsumableLoadout
  inventorySlots: InventorySlot[]
  hpThresholdPercent: number
  resourceThresholdPercent: number
  classResourceId: ConsumableResourceId
}): BattleConsumableSimState {
  const stockByItemId: Record<string, number> = {}

  for (const itemId of args.loadout) {
    if (itemId === null || stockByItemId[itemId] !== undefined) {
      continue
    }

    stockByItemId[itemId] = countItemInSlots(args.inventorySlots, itemId)
  }

  return {
    loadout: [...args.loadout],
    stockByItemId,
    readyAtByItemId: {},
    hpThresholdPercent: args.hpThresholdPercent,
    resourceThresholdPercent: args.resourceThresholdPercent,
    classResourceId: args.classResourceId,
    nextCheckAt: null,
  }
}