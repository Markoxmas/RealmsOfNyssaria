import { getEquipmentFusionCap, getEquipmentFusionLevel } from '@/lib/upgrade/getEquipmentFusionCap'
import type { EquipmentItem, Item } from '@/types/items/item'

/** Equipment name with a fusion progress suffix when the template supports fusion. */
export function formatEquipmentDisplayName(
  item: EquipmentItem,
  itemsById: Record<string, Item>,
): string {
  const cap = getEquipmentFusionCap(item.id, itemsById)
  if (cap === undefined) {
    return item.name
  }

  return `${item.name} (${getEquipmentFusionLevel(item)}/${cap})`
}