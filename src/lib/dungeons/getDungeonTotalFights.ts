import type { DungeonTask } from '@/types/tasks/dungeonTask'

export function getDungeonTotalFights(task: Pick<DungeonTask, 'amount' | 'sequence'>): number {
  return task.amount * task.sequence.length
}
