import type { CraftStack } from '@/types/professions/craftStack'
import type { CraftTask } from '@/types/tasks/craftTask'

export type CraftQueueItem = {
  craftId: string
  craftName: string
  amount: number
  durationMs: number
  expPerCraft: number
  materials: CraftStack[]
  outputs: CraftStack[]
}

export function buildCraftTasks(args: {
  professionId: string
  professionName: string
  items: CraftQueueItem[]
  queueStartsAt: number
  createId: () => string
}): CraftTask[] {
  let cursor = args.queueStartsAt
  const tasks: CraftTask[] = []

  for (const item of args.items) {
    if (item.amount <= 0) {
      continue
    }

    const startedAt = cursor
    const endsAt = startedAt + item.amount * item.durationMs

    tasks.push({
      kind: 'craft',
      id: args.createId(),
      professionId: args.professionId,
      professionName: args.professionName,
      craftId: item.craftId,
      craftName: item.craftName,
      amount: item.amount,
      durationMs: item.durationMs,
      expPerCraft: item.expPerCraft,
      materials: item.materials,
      outputs: item.outputs,
      startedAt,
      endsAt,
      grantedAmount: 0,
    })

    cursor = endsAt
  }

  return tasks
}
