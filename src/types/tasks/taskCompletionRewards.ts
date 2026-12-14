import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { TaskProfessionExpReward } from '@/types/tasks/taskProfessionExpReward'

/** Summary of what the player earned from a completed task (already applied except battle loot). */
export type TaskCompletionRewards = {
  sourceLabel: string
  gold: number
  items: BattleItemDrop[]
  professionExp: TaskProfessionExpReward[]
}