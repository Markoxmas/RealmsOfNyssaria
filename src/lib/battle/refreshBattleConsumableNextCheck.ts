import { defaultItemsById } from '@/config/default/loaders/items'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { ConsumableItem } from '@/types/items/item'
import type { ConsumableLoadoutSlotIndex } from '@/types/skills/consumableLoadout'
import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'

function getConsumableItem(itemId: string): ConsumableItem | undefined {
  const item = defaultItemsById[itemId]
  return item?.type === 'consumable' ? item : undefined
}

function hpPercent(character: BattleActorRuntime): number {
  if (character.combatant.maxHp <= 0) {
    return 100
  }

  return (character.hp / character.combatant.maxHp) * 100
}

function resourcePercent(character: BattleActorRuntime): number {
  if (character.maxResource <= 0) {
    return 100
  }

  return (character.resource / character.maxResource) * 100
}

function lowestLoadoutSlotForResource(
  loadout: BattleConsumableSimState['loadout'],
  resourceId: ConsumableItem['resourceId'],
): ConsumableLoadoutSlotIndex | null {
  for (let index = 0; index < consumableLoadoutSlotCount; index += 1) {
    const itemId = loadout[index as ConsumableLoadoutSlotIndex]
    if (itemId === null) {
      continue
    }

    const item = getConsumableItem(itemId)
    if (item?.resourceId === resourceId) {
      return index as ConsumableLoadoutSlotIndex
    }
  }

  return null
}

function itemReadyAt(sim: BattleConsumableSimState, itemId: string): number {
  return sim.readyAtByItemId[itemId] ?? 0
}

function canUseItem(sim: BattleConsumableSimState, itemId: string, at: number): boolean {
  return (sim.stockByItemId[itemId] ?? 0) > 0 && itemReadyAt(sim, itemId) <= at
}

/** Schedules the next consumable auto-use check from thresholds, stock, and cooldowns. */
export function refreshBattleConsumableNextCheck(args: {
  sim: BattleConsumableSimState
  character: BattleActorRuntime
  at: number
}): void {
  const needsHp = hpPercent(args.character) < args.sim.hpThresholdPercent
  const needsResource = resourcePercent(args.character) < args.sim.resourceThresholdPercent

  let earliestUseAt: number | null = null

  if (needsHp) {
    const slotIndex = lowestLoadoutSlotForResource(args.sim.loadout, 'hp')
    const itemId = slotIndex === null ? null : args.sim.loadout[slotIndex]
    if (itemId) {
      if (canUseItem(args.sim, itemId, args.at)) {
        earliestUseAt = args.at
      } else {
        const readyAt = itemReadyAt(args.sim, itemId)
        earliestUseAt = earliestUseAt === null ? readyAt : Math.min(earliestUseAt, readyAt)
      }
    }
  }

  if (needsResource && earliestUseAt !== args.at) {
    const slotIndex = lowestLoadoutSlotForResource(args.sim.loadout, args.sim.classResourceId)
    const itemId = slotIndex === null ? null : args.sim.loadout[slotIndex]
    if (itemId) {
      if (canUseItem(args.sim, itemId, args.at)) {
        earliestUseAt = args.at
      } else {
        const readyAt = itemReadyAt(args.sim, itemId)
        if (earliestUseAt === null) {
          earliestUseAt = readyAt
        } else {
          earliestUseAt = Math.min(earliestUseAt, readyAt)
        }
      }
    }
  }

  if (!needsHp && !needsResource) {
    args.sim.nextCheckAt = null
    return
  }

  args.sim.nextCheckAt = earliestUseAt
}