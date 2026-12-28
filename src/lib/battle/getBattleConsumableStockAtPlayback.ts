import { countConsumableUsesInEvents } from '@/lib/battle/countConsumableUsesInEvents'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'

/** Bag counts for loadout items after consumable uses visible in playback. */
export function getBattleConsumableStockAtPlayback(args: {
  inventorySlots: InventorySlot[]
  loadout: ConsumableLoadout
  events: readonly BattleEvent[]
  nowMs: number
  inventoryUsesProcessedUpToIndex: number
}): Record<string, number> {
  const stock: Record<string, number> = {}

  for (const itemId of args.loadout) {
    if (itemId === null || stock[itemId] !== undefined) {
      continue
    }

    stock[itemId] = countItemInSlots(args.inventorySlots, itemId)
  }

  const playbackUses = countConsumableUsesInEvents({
    events: args.events,
    upToAt: args.nowMs,
  })

  const committedUses = countConsumableUsesInEvents({
    events: args.events,
    upToIndex: args.inventoryUsesProcessedUpToIndex,
  })

  for (const itemId of Object.keys(stock)) {
    const inBag = stock[itemId] ?? 0
    const duringPlayback = playbackUses[itemId] ?? 0
    const alreadyDeducted = committedUses[itemId] ?? 0
    stock[itemId] = Math.max(0, inBag - duringPlayback + alreadyDeducted)
  }

  return stock
}