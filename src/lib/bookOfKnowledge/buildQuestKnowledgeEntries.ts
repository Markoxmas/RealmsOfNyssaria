import { getQuestAssignmentBookTab } from '@/lib/bookOfKnowledge/getQuestAssignmentBookTab'
import { collectQuestLorePlainText } from '@/lib/quests/collectQuestLorePlainText'
import type { QuestKnowledgeEntry } from '@/types/bookOfKnowledge/questKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type BuildQuestKnowledgeEntriesArgs = {
  quests: Quest[]
  itemsById: Record<string, Item>
  monstersById: Record<string, Monster>
  craftsById: Record<string, Craft>
  professions: Profession[]
}

function professionNameForCraft(craftId: string, professions: Profession[]): string {
  const match = professions.find(
    (profession) => profession.kind === 'craft' && profession.items.includes(craftId),
  )

  return match?.name ?? 'Craft'
}

function assignmentTargetLabel(
  type: Quest['assignments'][number]['type'],
  targetId: string,
  args: BuildQuestKnowledgeEntriesArgs,
): string {
  switch (type) {
    case 'kill':
      return args.monstersById[targetId]?.name ?? targetId
    case 'gather':
    case 'collect':
      return args.itemsById[targetId]?.name ?? targetId
    case 'craft': {
      const craft = args.craftsById[targetId]
      if (craft?.output[0]) {
        return args.itemsById[craft.output[0].id]?.name ?? targetId
      }

      return professionNameForCraft(targetId, args.professions)
    }
    default:
      return targetId
  }
}

function buildSearchText(entry: Omit<QuestKnowledgeEntry, 'searchText'>): string {
  return [
    entry.title,
    entry.id,
    ...entry.description,
    ...entry.loreText,
    ...entry.assignments.map((a) => `${a.description} ${a.targetLabel}`),
    ...entry.rewards.map((r) => r.itemName),
  ].join('\n')
}

export function buildQuestKnowledgeEntries(args: BuildQuestKnowledgeEntriesArgs): QuestKnowledgeEntry[] {
  return args.quests
    .map((quest) => {
      const assignments = quest.assignments.map((assignment) => {
        const bookTab = getQuestAssignmentBookTab(assignment.type, assignment.targetId, args.itemsById)
        const bookLinkId =
          assignment.type === 'craft' ? assignment.targetId : assignment.targetId

        return {
          type: assignment.type,
          description: assignment.description,
          targetId: assignment.targetId,
          targetLabel: assignmentTargetLabel(assignment.type, assignment.targetId, args),
          amount: assignment.amount,
          bookTab,
          bookLinkId,
        }
      })

      const rewards = quest.rewards.map((reward) => {
        const item = args.itemsById[reward.id]
        const itemTab = item?.type === 'equipment' ? ('equipment' as const) : ('items' as const)

        return {
          itemId: reward.id,
          itemName: item?.name ?? reward.id,
          amount: reward.amount,
          itemTab,
        }
      })

      const loreText = collectQuestLorePlainText(quest)

      const withoutSearch: Omit<QuestKnowledgeEntry, 'searchText'> = {
        id: quest.id,
        title: quest.title,
        description: quest.description,
        loreText,
        assignments,
        rewards,
        exp: quest.exp,
      }

      return {
        ...withoutSearch,
        searchText: buildSearchText(withoutSearch),
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}
