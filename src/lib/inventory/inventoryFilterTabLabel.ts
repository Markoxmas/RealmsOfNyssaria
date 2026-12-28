import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'

const labels: Record<InventoryFilterTabId, string> = {
  equipment: 'Equipment',
  profession: 'Profession',
  consumable: 'Consumable',
  upgrade: 'Upgrade',
  quest: 'Quest',
}

export function inventoryFilterTabLabel(tabId: InventoryFilterTabId): string {
  return labels[tabId]
}