import { defaultItemsById } from '@/config/default/loaders/items'
import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'

export type BattleConsumableSlotPlayback = {
  itemId: string | null
  cooldownRemainingMs: number
}

/** Per-slot consumable cooldown for battle HUD playback. */
export function getBattleConsumablePlaybackState(args: {
  events: BattleEvent[]
  nowMs: number
  loadout: ConsumableLoadout
  isComplete: boolean
}): BattleConsumableSlotPlayback[] {
  const slots = args.loadout.map((itemId) => ({
    itemId,
    cooldownRemainingMs: 0,
  }))

  if (args.isComplete) {
    return slots
  }

  const readyAtByItemId: Record<string, number> = {}

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (
      event.consumableItemId &&
      event.consumableReadyAt !== undefined &&
      (event.kind === undefined || event.kind === 'consumableUse')
    ) {
      readyAtByItemId[event.consumableItemId] = event.consumableReadyAt
    }
  }

  for (let index = 0; index < consumableLoadoutSlotCount; index += 1) {
    const itemId = slots[index]?.itemId
    if (!itemId) {
      continue
    }

    const item = defaultItemsById[itemId]
    const readyAt = readyAtByItemId[itemId] ?? 0
    if (item?.type !== 'consumable') {
      continue
    }

    slots[index] = {
      itemId,
      cooldownRemainingMs: Math.max(0, readyAt - args.nowMs),
    }
  }

  return slots
}

export function formatBattleConsumableCooldownLabel(cooldownRemainingMs: number): string | null {
  return formatSkillCooldownSeconds(cooldownRemainingMs)
}