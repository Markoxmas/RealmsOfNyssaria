import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { buildEquipmentEnchantmentTooltipLines } from '@/lib/items/buildEquipmentEnchantmentTooltipLines'
import { buildEquipmentGemSlotTooltipLines } from '@/lib/items/buildEquipmentGemSlotTooltipLines'
import { formatCharacterItemStatBonusTooltipLine } from '@/lib/items/formatCharacterItemStatBonus'
import { formatConsumableRestoreLine } from '@/lib/items/formatConsumableRestoreLine'
import { formatItemTierLabel } from '@/lib/items/formatItemTierLabel'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { EquipmentTooltipContext } from '@/types/items/equipmentTooltipContext'
import type { Item } from '@/types/items/item'

/** Builds tooltip lines for an item (equipment gets stats/restrictions; others get name). */
export function getEquipmentTooltipContent(
  item: Item,
  context: EquipmentTooltipContext,
): EquipmentTooltipContent | null {
  if (item.type === 'gem') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel: 'Gem',
      stats: [formatCharacterItemStatBonusTooltipLine(item.bonus)],
    }
  }

  if (item.type === 'enchantment') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel: 'Enchantment',
      stats: item.bonuses.map((bonus) => formatCharacterItemStatBonusTooltipLine(bonus)),
      infoLines: [`Valid on: ${item.equipment.join(', ')}`],
    }
  }

  if (item.type === 'consumable') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel: 'Consumable',
      stats: [formatConsumableRestoreLine(item)],
    }
  }

  if (item.type !== 'equipment') {
    return {
      name: item.name,
      rarity: 'common',
      stats: [],
    }
  }

  const tierLabel = formatItemTierLabel(item.tier) ?? undefined
  const gemSlotLines = buildEquipmentGemSlotTooltipLines(item, context.itemsById)
  const enchantmentStatLines = buildEquipmentEnchantmentTooltipLines(item, context.itemsById)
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

  for (const bonus of item.bonuses) {
    stats.push(formatCharacterItemStatBonusTooltipLine(bonus))
  }

  return {
    name: item.name,
    rarity: item.rarity,
    tierLabel,
    gemSlotLines: gemSlotLines.length > 0 ? gemSlotLines : undefined,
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
    enchantmentStatLines:
      enchantmentStatLines.length > 0 ? enchantmentStatLines : undefined,
  }
}
