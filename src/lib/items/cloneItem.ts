import type { Item } from '@/types/items/item'

/** Deep enough copy so inventory/equipment mutations do not affect config templates. */
export function cloneItem(item: Item): Item {
  if (item.type === 'equipment') {
    return {
      ...item,
      gems: [...item.gems],
      bonuses: item.bonuses.map((bonus) => ({ ...bonus })),
    }
  }

  if (item.type === 'enchantment') {
    return {
      ...item,
      equipment: [...item.equipment],
      bonuses: item.bonuses.map((bonus) => ({ ...bonus })),
    }
  }

  return { ...item }
}