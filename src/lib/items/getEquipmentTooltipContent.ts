import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { formatItemTierLabel } from '@/lib/items/formatItemTierLabel'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { EquipmentTooltipContext } from '@/types/items/equipmentTooltipContext'
import type { Item } from '@/types/items/item'

/** Builds tooltip lines for an item (equipment gets stats/restrictions; others get name). */
export function getEquipmentTooltipContent(
  item: Item,
  context: EquipmentTooltipContext,
): EquipmentTooltipContent | null {
  const tierLabel = formatItemTierLabel(item.tier) ?? undefined

  if (item.type !== 'equipment') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel,
      stats: [],
    }
  }

  if (item.rarity === undefined) {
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
    rarity: item.rarity,
    tierLabel,
    stats,
    classRestriction: item.classId
      ? {
          label: `Requires ${characterClassLabel(item.classId)}`,
          met: canEquipItemForClass(item, context.classId),
        }
      : undefined,
    levelRestriction: item.requiredLevel !== undefined
      ? {
          label: `Requires Level ${item.requiredLevel}`,
          met: canEquipItemForLevel(item, context.level),
        }
      : undefined,
  }
}
