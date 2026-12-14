import { splitBattleItemDrops } from '@/lib/battle/splitBattleItemDrops'
import { mergeBattleItemDrops } from '@/lib/tasks/mergeBattleItemDrops'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BossTask } from '@/types/tasks/bossTask'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

type CombatTaskWithDrops = BattleTask | DungeonTask | BossTask

/** Deferred gold and items for fully completed kills (loot modal timing). */
export function getCombatDeferredRewardsForKills(
  task: CombatTaskWithDrops,
  completedKillCount: number,
): { gold: number; items: BattleItemDrop[] } {
  if (completedKillCount <= 0) {
    return { gold: 0, items: [] }
  }

  let gold = 0
  const deferredItems: BattleItemDrop[] = []

  for (let killIndex = 0; killIndex < completedKillCount; killIndex += 1) {
    const killDrops = task.dropsByKill[killIndex]
    if (!killDrops) {
      continue
    }

    gold += killDrops.gold
    const { deferredItems: killDeferred } = splitBattleItemDrops(killDrops.items)
    deferredItems.push(...killDeferred)
  }

  return {
    gold,
    items: mergeBattleItemDrops(deferredItems),
  }
}