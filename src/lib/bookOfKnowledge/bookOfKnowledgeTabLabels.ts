import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

const tabLabels: Record<BookOfKnowledgeTabId, string> = {
  map: 'Map',
  monsters: 'Monsters',
  equipment: 'Equipment',
  items: 'Items',
  professions: 'Professions',
  quests: 'Quests',
}

export function bookOfKnowledgeTabLabel(tabId: BookOfKnowledgeTabId): string {
  return tabLabels[tabId]
}
