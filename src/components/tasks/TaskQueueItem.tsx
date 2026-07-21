import { GatherTaskQueueItem } from '@/components/tasks/GatherTaskQueueItem'
import { BattleTaskQueueItem } from '@/components/tasks/BattleTaskQueueItem'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueItemProps = {
  task: TaskItem
  nowMs: number
}

export function TaskQueueItem({ task, nowMs }: TaskQueueItemProps) {
  if (task.kind === 'battle') {
    return <BattleTaskQueueItem task={task} nowMs={nowMs} />
  }

  return <GatherTaskQueueItem task={task} nowMs={nowMs} />
}
