import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import { getTaskQueueTotalRemainingMs } from '@/lib/tasks/getTaskQueueTotalRemainingMs'
import type { TaskItem } from '@/types/tasks/taskItem'

type TaskQueueTotalTimeProps = {
  tasks: TaskItem[]
  nowMs: number
}

export function TaskQueueTotalTime({ tasks, nowMs }: TaskQueueTotalTimeProps) {
  if (tasks.length === 0) {
    return null
  }

  const { totalRemainingMs, usesEstimateLabel } = getTaskQueueTotalRemainingMs(tasks, nowMs)
  const formatted = formatTaskCountdown(totalRemainingMs)

  return (
    <p className="text-center text-lg font-bold text-stone-200 md:text-xl">
      {usesEstimateLabel ? `Est. ${formatted}` : formatted}
    </p>
  )
}