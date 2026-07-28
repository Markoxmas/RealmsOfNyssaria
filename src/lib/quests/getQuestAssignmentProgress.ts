import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestEntry } from '@/types/quests/questEntry'

export function getQuestAssignmentProgress(args: {
  assignment: QuestAssignment
  entry: QuestEntry | undefined
  slots: InventorySlot[]
}): number {
  const { assignment, entry, slots } = args

  switch (assignment.type) {
    case 'kill':
      return entry?.killsByTargetId[assignment.targetId] ?? 0
    case 'gather':
    case 'collect':
      return countItemInSlots(slots, assignment.targetId)
    case 'craft': {
      const craft = defaultCraftsById[assignment.targetId]
      const outputId = craft?.output[0]?.id
      if (!outputId) {
        return 0
      }
      return countItemInSlots(slots, outputId)
    }
    default:
      return 0
  }
}
