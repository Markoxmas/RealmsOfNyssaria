import { defaultItemsById } from '@/config/default/loaders/items'

export function isQuestItemId(itemId: string): boolean {
  return defaultItemsById[itemId]?.type === 'quest'
}
