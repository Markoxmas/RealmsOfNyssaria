import type { GatherTask } from '@/types/tasks/gatherTask'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type GatherQueueItem = {
  itemId: string
  itemName: string
  amount: number
  durationMs: number
}

export function buildGatherTasks(args: {
  professionName: string
  items: GatherQueueItem[]
  queueStartsAt: number
  createId: () => string
  activityLocation?: TaskActivityLocation
}): GatherTask[] {
  let cursor = args.queueStartsAt
  const tasks: GatherTask[] = []

  for (const item of args.items) {
    if (item.amount <= 0) {
      continue
    }

    const startedAt = cursor
    const endsAt = startedAt + item.amount * item.durationMs

    tasks.push({
      kind: 'gather',
      id: args.createId(),
      professionName: args.professionName,
      itemId: item.itemId,
      itemName: item.itemName,
      amount: item.amount,
      durationMs: item.durationMs,
      startedAt,
      endsAt,
      grantedAmount: 0,
      activityLocation: args.activityLocation,
    })

    cursor = endsAt
  }

  return tasks
}
