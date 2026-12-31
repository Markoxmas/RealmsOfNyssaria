import { getCraftTaskCompletionRewards } from '@/lib/tasks/getCraftTaskCompletionRewards'
import { getGatherTaskCompletionRewards } from '@/lib/tasks/getGatherTaskCompletionRewards'
import { getTravelTaskCompletionRewards } from '@/lib/tasks/getTravelTaskCompletionRewards'
import type { BossTask } from '@/types/tasks/bossTask'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { DungeonTask } from '@/types/tasks/dungeonTask'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'
import type { TaskItem } from '@/types/tasks/taskItem'

function getCombatTaskCompletionRewards(
  task: BattleTask | DungeonTask | BossTask,
): TaskCompletionRewards {
  const sourceLabel =
    task.kind === 'dungeon'
      ? `Dungeon: ${task.dungeonName}`
      : task.kind === 'boss'
        ? `Boss: ${task.monsterName}`
        : `Battle: ${task.monsterName}`

  return {
    sourceLabel,
    gold: task.drops.gold,
    items: task.drops.items,
    professionExp: [],
  }
}

export function getTaskCompletionRewards(task: TaskItem): TaskCompletionRewards {
  switch (task.kind) {
    case 'gather':
      return getGatherTaskCompletionRewards(task)
    case 'craft':
      return getCraftTaskCompletionRewards(task)
    case 'travel':
      return getTravelTaskCompletionRewards(task)
    case 'resurrection':
      return {
        sourceLabel: `Resurrecting: ${task.monsterName}`,
        gold: 0,
        items: [],
        professionExp: [],
      }
    case 'battle':
    case 'dungeon':
    case 'boss':
      return getCombatTaskCompletionRewards(task)
  }
}