import type { QuestAssignmentType } from '@/types/quests/questAssignmentType'

const questAssignmentTypes: ReadonlySet<string> = new Set<QuestAssignmentType>([
  'kill',
  'gather',
  'craft',
  'collect',
])

export function isQuestAssignmentType(value: unknown): value is QuestAssignmentType {
  return typeof value === 'string' && questAssignmentTypes.has(value)
}
