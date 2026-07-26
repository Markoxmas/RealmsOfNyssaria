import type { QuestAssignmentType } from '@/types/quests/questAssignmentType'

export type QuestAssignment = {
  type: QuestAssignmentType
  /** Human-readable objective text, e.g. "Kill 10 pirates". */
  description: string
  /**
   * Target id depending on type:
   * - kill: monster id
   * - gather / collect: item id
   * - craft: craft id
   */
  targetId: string
  /** Required count to complete this assignment. */
  amount: number
}
