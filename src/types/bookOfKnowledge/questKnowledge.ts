import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'
import type { QuestAssignmentType } from '@/types/quests/questAssignmentType'

export type QuestKnowledgeAssignment = {
  type: QuestAssignmentType
  description: string
  targetId: string
  targetLabel: string
  amount: number
  bookTab: BookOfKnowledgeTabId
  bookLinkId: string
}

export type QuestKnowledgeReward = {
  itemId: string
  itemName: string
  amount: number
  itemTab: 'items' | 'equipment'
}

export type QuestKnowledgeEntry = {
  id: string
  title: string
  description: string[]
  assignments: QuestKnowledgeAssignment[]
  rewards: QuestKnowledgeReward[]
  exp: number
  searchText: string
}
