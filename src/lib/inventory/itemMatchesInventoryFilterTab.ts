import type { Item } from '@/types/items/item'
import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'

/** Whether an item belongs on the given inventory filter tab. */
export function itemMatchesInventoryFilterTab(item: Item, tabId: InventoryFilterTabId): boolean {
  switch (tabId) {
    case 'equipment':
      return item.type === 'equipment'
    case 'profession':
      return item.type === 'profession'
    case 'consumable':
      return item.type === 'consumable'
    case 'upgrade':
      return item.type === 'gem' || item.type === 'enchantment'
    case 'quest':
      return item.type === 'quest' || item.type === 'chest'
    default: {
      const _exhaustive: never = tabId
      return _exhaustive
    }
  }
}