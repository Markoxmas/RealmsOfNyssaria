import {
  bookOfKnowledgeTabIds,
  type BookOfKnowledgeTabId,
} from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

export function parseBookOfKnowledgeTab(value: string | null | undefined): BookOfKnowledgeTabId {
  if (value && (bookOfKnowledgeTabIds as readonly string[]).includes(value)) {
    return value as BookOfKnowledgeTabId
  }

  return 'map'
}
