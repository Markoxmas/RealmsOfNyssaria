import type { ReactNode } from 'react'
import { TaskQueueCancelControl } from '@/components/tasks/TaskQueueCancelControl'
import type { TaskCancelRewardsSummary } from '@/types/tasks/taskCancelRewardsSummary'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueItemFrameProps = {
  task: TaskItem
  nowMs: number
  onCancelRewardsSummary: (summary: TaskCancelRewardsSummary) => void
  children: ReactNode
}

export function TaskQueueItemFrame({
  task,
  nowMs,
  onCancelRewardsSummary,
  children,
}: TaskQueueItemFrameProps) {
  return (
    <div className="relative">
      <TaskQueueCancelControl
        task={task}
        nowMs={nowMs}
        onCancelRewardsSummary={onCancelRewardsSummary}
      />
      <div className="pr-9">{children}</div>
    </div>
  )
}