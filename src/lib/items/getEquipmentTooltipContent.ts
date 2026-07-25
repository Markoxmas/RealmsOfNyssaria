import { characterClassLabel } from '@/lib/character/characterClassLabel'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { Item } from '@/types/items/item'

/** Builds tooltip lines for an equipment item. */
export function getEquipmentTooltipContent(item: Item): EquipmentTooltipContent | null {
  if (item.type !== 'equipment') {
    return null
  }

  const stats: string[] = []
  if (item.str !== undefined && item.str > 0) {
    stats.push(`+${item.str} STR`)
  }
  if (item.sta !== undefined && item.sta > 0) {
    stats.push(`+${item.sta} STA`)
  }
  if (item.int !== undefined && item.int > 0) {
    stats.push(`+${item.int} INT`)
  }
  if (item.dex !== undefined && item.dex > 0) {
    stats.push(`+${item.dex} DEX`)
  }

  return {
    name: item.name,
    stats,
    classRestriction: item.classId ? characterClassLabel(item.classId) : undefined,
  }
}
