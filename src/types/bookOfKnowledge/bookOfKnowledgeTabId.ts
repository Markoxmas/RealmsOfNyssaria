export const bookOfKnowledgeTabIds = [
  'map',
  'monsters',
  'equipment',
  'items',
  'professions',
  'quests',
] as const

export type BookOfKnowledgeTabId = (typeof bookOfKnowledgeTabIds)[number]
