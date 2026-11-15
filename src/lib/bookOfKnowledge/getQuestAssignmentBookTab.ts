import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'
import type { Item } from '@/types/items/item'
import type { QuestAssignmentType } from '@/types/quests/questAssignmentType'
import type { Profession } from '@/types/professions/profession'

export function getQuestAssignmentBookTab(
  type: QuestAssignmentType,
  targetId: string,
  itemsById: Record<string, Item>,
): BookOfKnowledgeTabId {
  switch (type) {
    case 'kill':
      return 'monsters'
    case 'gather':
    case 'collect': {
      const item = itemsById[targetId]
      return item?.type === 'equipment' ? 'equipment' : 'items'
    }
    case 'craft':
      return 'professions'
    default:
      return 'quests'
  }
}

/** Profession id to link when assignment type is craft (craft id is the assignment target). */
export function getQuestCraftProfessionId(
  craftId: string,
  professions: Profession[],
): string | undefined {
  return professions.find(
    (profession) => profession.kind === 'craft' && profession.items.includes(craftId),
  )?.id
}
