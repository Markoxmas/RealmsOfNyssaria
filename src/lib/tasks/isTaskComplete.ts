import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import { getCraftTaskProgress } from '@/lib/tasks/getCraftTaskProgress'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import { getResurrectionTaskProgress } from '@/lib/tasks/getResurrectionTaskProgress'
import { getTravelTaskProgress } from '@/lib/tasks/getTravelTaskProgress'
import type { TaskItem } from '@/types/tasks/taskItem'

export function isTaskComplete(task: TaskItem, nowMs: number): boolean {
  switch (task.kind) {
    case 'resurrection':
      return getResurrectionTaskProgress(task, nowMs).isComplete
    case 'gather':
      return getGatherTaskProgress(task, nowMs).isComplete
    case 'craft':
      return getCraftTaskProgress(task, nowMs).isComplete
    case 'battle':
    case 'boss':
      return getBattleTaskProgress(task, nowMs).isComplete
    case 'dungeon':
      return getDungeonTaskProgress(task, nowMs).isComplete
    case 'travel':
      return getTravelTaskProgress(task, nowMs).isComplete
  }
}