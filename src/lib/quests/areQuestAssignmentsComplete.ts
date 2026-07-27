import { getQuestAssignmentProgress } from '@/lib/quests/getQuestAssignmentProgress'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { Quest } from '@/types/quests/quest'
import type { QuestEntry } from '@/types/quests/questEntry'

export function areQuestAssignmentsComplete(args: {
  quest: Quest
  entry: QuestEntry | undefined
  slots: InventorySlot[]
}): boolean {
  return args.quest.assignments.every((assignment) => {
    const current = getQuestAssignmentProgress({
      assignment,
      entry: args.entry,
      slots: args.slots,
    })
    return current >= assignment.amount
  })
}
