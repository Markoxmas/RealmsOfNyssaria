import { defaultCraftsById } from '@/config/default/crafting'
import { defaultItemsById } from '@/config/default/items'
import { defaultMonstersById, defaultMonstersConfig } from '@/config/default/monsters'
import { defaultProfessionsById, defaultProfessionsConfig } from '@/config/default/professions'
import { getMaxCraftAmount } from '@/lib/crafting/getMaxCraftAmount'
import { findMonsterDroppingItem } from '@/lib/monsters/findMonsterDroppingItem'
import { findProfessionForCraft } from '@/lib/quests/findProfessionForCraft'
import { getQuestAssignmentProgress } from '@/lib/quests/getQuestAssignmentProgress'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestEntry } from '@/types/quests/questEntry'

export function canCreateQuestAssignmentTask(args: {
  assignment: QuestAssignment
  entry: QuestEntry | undefined
  slots: InventorySlot[]
  professionLevels: Record<string, number>
  characterHp: number
}): boolean {
  const current = getQuestAssignmentProgress({
    assignment: args.assignment,
    entry: args.entry,
    slots: args.slots,
  })
  const remaining = args.assignment.amount - current
  if (remaining <= 0) {
    return false
  }

  switch (args.assignment.type) {
    case 'kill':
      return (
        args.characterHp > 0 && defaultMonstersById[args.assignment.targetId] !== undefined
      )
    case 'gather': {
      const item = defaultItemsById[args.assignment.targetId]
      if (
        !item ||
        item.type !== 'profession' ||
        item.subtype === undefined ||
        item.duration === undefined ||
        item.level === undefined
      ) {
        return false
      }
      const profession = defaultProfessionsById[item.subtype]
      const level = args.professionLevels[item.subtype] ?? 1
      return Boolean(profession && profession.kind === 'gather' && level >= item.level)
    }
    case 'craft': {
      const craft = defaultCraftsById[args.assignment.targetId]
      const profession = findProfessionForCraft(
        args.assignment.targetId,
        defaultProfessionsConfig.professions,
      )
      if (!craft || !profession) {
        return false
      }
      const level = args.professionLevels[profession.id] ?? 1
      if (level < craft.level) {
        return false
      }
      return getMaxCraftAmount(args.slots, craft.materials) > 0
    }
    case 'collect':
      return (
        args.characterHp > 0 &&
        defaultItemsById[args.assignment.targetId] !== undefined &&
        findMonsterDroppingItem(args.assignment.targetId, defaultMonstersConfig.monsters) !==
          undefined
      )
    default:
      return false
  }
}
