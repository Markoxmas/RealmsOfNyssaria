import type { GatherProfessionItem, Item } from '@/types/items/item'

/** True when a profession item has all gather fields. */
export function isGatherProfessionItem(item: Item): item is GatherProfessionItem {
  return (
    item.type === 'profession' &&
    item.duration !== undefined &&
    item.exp !== undefined &&
    item.level !== undefined
  )
}
