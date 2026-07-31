import { BattleTaskQueueItem } from '@/components/tasks/BattleTaskQueueItem'
import { BossTaskQueueItem } from '@/components/tasks/BossTaskQueueItem'
import { CraftTaskQueueItem } from '@/components/tasks/CraftTaskQueueItem'
import { DungeonTaskQueueItem } from '@/components/tasks/DungeonTaskQueueItem'
import { GatherTaskQueueItem } from '@/components/tasks/GatherTaskQueueItem'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueItemProps = {
  task: TaskItem
  nowMs: number
}

export function TaskQueueItem({ task, nowMs }: TaskQueueItemProps) {
  if (task.kind === 'battle') {
    return <BattleTaskQueueItem task={task} nowMs={nowMs} />
  }

  if (task.kind === 'boss') {
    return <BossTaskQueueItem task={task} nowMs={nowMs} />
  }

  if (task.kind === 'dungeon') {
    return <DungeonTaskQueueItem task={task} nowMs={nowMs} />
  }

  if (task.kind === 'craft') {
    return <CraftTaskQueueItem task={task} nowMs={nowMs} />
  }

  return <GatherTaskQueueItem task={task} nowMs={nowMs} />
}