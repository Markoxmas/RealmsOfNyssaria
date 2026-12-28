/** Player-facing inventory filter tabs (view-only; slots are not split by bag). */
export type InventoryFilterTabId =
  | 'equipment'
  | 'profession'
  | 'consumable'
  | 'upgrade'
  | 'quest'

export const inventoryFilterTabIds: InventoryFilterTabId[] = [
  'equipment',
  'profession',
  'consumable',
  'upgrade',
  'quest',
]