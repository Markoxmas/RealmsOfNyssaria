import type { UnknownAction } from '@reduxjs/toolkit'
import { chestOpened } from '@/features/inventory/chestOpened'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { shopSlotPurchased } from '@/features/shops/shopsSlice'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { deferredCombatLootGranted } from '@/features/tasks/deferredCombatLootGranted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import type { AchievementItemObtainGain } from '@/features/achievements/achievementItemsObtained'

export function getItemGainsFromInventoryAction(
  action: UnknownAction,
): AchievementItemObtainGain[] {
  if (inventoryItemsAdded.match(action)) {
    return [{ itemId: action.payload.itemId, amount: action.payload.amount }]
  }

  if (gatherUnitsCompleted.match(action)) {
    return [{ itemId: action.payload.itemId, amount: action.payload.amount }]
  }

  if (craftUnitsCompleted.match(action)) {
    return action.payload.outputs.map((output) => ({
      itemId: output.id,
      amount: output.amount,
    }))
  }

  if (battleKillsCompleted.match(action)) {
    return action.payload.questItems.map((drop) => ({
      itemId: drop.itemId,
      amount: drop.amount,
    }))
  }

  if (battleLootCollected.match(action)) {
    return action.payload.items.map((drop) => ({
      itemId: drop.itemId,
      amount: drop.amount,
    }))
  }

  if (deferredCombatLootGranted.match(action)) {
    return action.payload.items.map((drop) => ({
      itemId: drop.itemId,
      amount: drop.amount,
    }))
  }

  if (questCompleted.match(action)) {
    return action.payload.rewards.map((reward) => ({
      itemId: reward.id,
      amount: reward.amount,
    }))
  }

  if (shopSlotPurchased.match(action)) {
    return [{ itemId: action.payload.itemId, amount: action.payload.amount }]
  }

  if (chestOpened.match(action)) {
    return action.payload.grants.flatMap((grant) =>
      grant.kind === 'item' ? [{ itemId: grant.itemId, amount: grant.amount }] : [],
    )
  }

  return []
}