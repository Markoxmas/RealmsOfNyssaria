import { BattleTaskQueueItem } from '@/components/tasks/BattleTaskQueueItem'
import { BossTaskQueueItem } from '@/components/tasks/BossTaskQueueItem'
import { CraftTaskQueueItem } from '@/components/tasks/CraftTaskQueueItem'
import { DungeonTaskQueueItem } from '@/components/tasks/DungeonTaskQueueItem'
import { GatherTaskQueueItem } from '@/components/tasks/GatherTaskQueueItem'
import { ResurrectionTaskQueueItem } from '@/components/tasks/ResurrectionTaskQueueItem'
import { TravelTaskQueueItem } from '@/components/tasks/TravelTaskQueueItem'
import { TaskQueueItemFrame } from '@/components/tasks/TaskQueueItemFrame'
import type { TaskCancelRewardsSummary } from '@/types/tasks/taskCancelRewardsSummary'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueItemProps = {
  task: TaskItem
  nowMs: number
  onCancelRewardsSummary: (summary: TaskCancelRewardsSummary) => void
}

export function TaskQueueItem({ task, nowMs, onCancelRewardsSummary }: TaskQueueItemProps) {
  let content

  if (task.kind === 'battle') {
    content = <BattleTaskQueueItem task={task} nowMs={nowMs} />
  } else if (task.kind === 'boss') {
    content = <BossTaskQueueItem task={task} nowMs={nowMs} />
  } else if (task.kind === 'dungeon') {
    content = <DungeonTaskQueueItem task={task} nowMs={nowMs} />
  } else if (task.kind === 'craft') {
    content = <CraftTaskQueueItem task={task} nowMs={nowMs} />
  } else if (task.kind === 'travel') {
    content = <TravelTaskQueueItem task={task} nowMs={nowMs} />
  } else if (task.kind === 'resurrection') {
    content = <ResurrectionTaskQueueItem task={task} nowMs={nowMs} />
  } else {
    content = <GatherTaskQueueItem task={task} nowMs={nowMs} />
  }

  return (
    <TaskQueueItemFrame
      task={task}
      nowMs={nowMs}
      onCancelRewardsSummary={onCancelRewardsSummary}
    >
      {content}
    </TaskQueueItemFrame>
  )
}