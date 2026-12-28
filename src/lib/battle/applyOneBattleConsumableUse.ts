import { defaultItemsById } from '@/config/default/loaders/items'
import { refreshBattleConsumableNextCheck } from '@/lib/battle/refreshBattleConsumableNextCheck'
import { createBattlePlaybackEvent } from '@/lib/battle/createBattlePlaybackEvent'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { BattleEvent } from '@/types/battle/battleEvent'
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

function lowestReadySlot(args: {
  sim: BattleConsumableSimState
  character: BattleActorRuntime
  resourceId: ConsumableItem['resourceId']
  at: number
}): { slotIndex: ConsumableLoadoutSlotIndex; item: ConsumableItem } | null {
  for (let index = 0; index < consumableLoadoutSlotCount; index += 1) {
    const slotIndex = index as ConsumableLoadoutSlotIndex
    const itemId = args.sim.loadout[slotIndex]
    if (itemId === null) {
      continue
    }

    const item = getConsumableItem(itemId)
    if (!item || item.resourceId !== args.resourceId) {
      continue
    }

    if ((args.sim.stockByItemId[itemId] ?? 0) <= 0) {
      continue
    }

    if ((args.sim.readyAtByItemId[itemId] ?? 0) > args.at) {
      continue
    }

    return { slotIndex, item }
  }

  return null
}

/** Uses one auto consumable when thresholds are met. Returns true when an item was consumed. */
export function applyOneBattleConsumableUse(args: {
  sim: BattleConsumableSimState
  character: BattleActorRuntime
  at: number
  battleIndex: number
  monsterHp: number
  events: BattleEvent[]
}): boolean {
  let pick = null as ReturnType<typeof lowestReadySlot>

  if (hpPercent(args.character) < args.sim.hpThresholdPercent) {
    pick = lowestReadySlot({
      sim: args.sim,
      character: args.character,
      resourceId: 'hp',
      at: args.at,
    })
  }

  if (pick === null && resourcePercent(args.character) < args.sim.resourceThresholdPercent) {
    pick = lowestReadySlot({
      sim: args.sim,
      character: args.character,
      resourceId: args.sim.classResourceId,
      at: args.at,
    })
  }

  if (pick === null) {
    refreshBattleConsumableNextCheck({
      sim: args.sim,
      character: args.character,
      at: args.at,
    })
    return false
  }

  const { item } = pick
  const healAmount =
    item.resourceId === 'hp'
      ? Math.min(item.restoreAmount, args.character.combatant.maxHp - args.character.hp)
      : 0
  if (item.resourceId === 'hp') {
    args.character.hp = Math.min(
      args.character.combatant.maxHp,
      args.character.hp + item.restoreAmount,
    )
  } else {
    args.character.resource = Math.min(
      args.character.maxResource,
      args.character.resource + item.restoreAmount,
    )
  }

  args.sim.stockByItemId[item.id] = Math.max(0, (args.sim.stockByItemId[item.id] ?? 0) - 1)
  args.sim.readyAtByItemId[item.id] = args.at + item.cooldown

  args.events.push(
    createBattlePlaybackEvent({
      at: args.at,
      battleIndex: args.battleIndex,
      attacker: 'character',
      damage: 0,
      characterHp: args.character.hp,
      characterMaxHp: args.character.combatant.maxHp,
      characterResource: args.character.resource,
      characterMaxResource: args.character.maxResource,
      characterShield: args.character.shield,
      monsterHp: args.monsterHp,
      isCrit: false,
      isBlocked: false,
      heal: healAmount,
      kind: 'consumableUse',
      consumableItemId: item.id,
      consumableReadyAt: args.sim.readyAtByItemId[item.id],
    }),
  )

  refreshBattleConsumableNextCheck({
    sim: args.sim,
    character: args.character,
    at: args.at,
  })

  return true
}