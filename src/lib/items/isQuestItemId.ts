import { defaultItemsById } from '@/config/default/items'

export function isQuestItemId(itemId: string): boolean {
  return defaultItemsById[itemId]?.type === 'quest'
}
