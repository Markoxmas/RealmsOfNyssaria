import { getGatherTaskProgress } from '@/lib/tasks/getGatherTaskProgress'
import type { CraftTask } from '@/types/tasks/craftTask'
import type { GatherTaskProgress } from '@/types/tasks/gatherTaskProgress'

/** Craft tasks use the same timed-unit progress model as gather tasks. */
export function getCraftTaskProgress(task: CraftTask, nowMs: number): GatherTaskProgress {
  return getGatherTaskProgress(
    {
      kind: 'gather',
      id: task.id,
      professionName: task.professionName,
      itemId: task.craftId,
      itemName: task.craftName,
      amount: task.amount,
      durationMs: task.durationMs,
      startedAt: task.startedAt,
      endsAt: task.endsAt,
      grantedAmount: task.grantedAmount,
    },
    nowMs,
  )
}
