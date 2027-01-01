import { getEquipmentSlotEquipCompareDeltaByStatId } from '@/lib/character/getEquipmentSlotEquipCompareDeltaByStatId'
import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'
import { characterClassLabel } from '@/lib/character/characterClassLabel'
import { buildEquipmentEnchantmentTooltipLines } from '@/lib/items/buildEquipmentEnchantmentTooltipLines'
import {
  buildEquipmentGemSlotTooltipLines,
  emptyEquipmentGemSlotTooltipLabel,
} from '@/lib/items/buildEquipmentGemSlotTooltipLines'
import { appendEquipCompareMissingStatLossLines } from '@/lib/items/appendEquipCompareMissingStatLossLines'
import { buildEquipmentTooltipStatLine } from '@/lib/items/buildEquipmentTooltipStatLine'
import { formatCharacterItemStatBonusTooltipLine } from '@/lib/items/formatCharacterItemStatBonus'
import { formatConsumableRestoreLine } from '@/lib/items/formatConsumableRestoreLine'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { formatEquipmentDisplayName } from '@/lib/items/formatEquipmentDisplayName'
import {
  getFusionScaledEquipmentBonuses,
  getFusionScaledEquipmentPrimaryAttributes,
} from '@/lib/upgrade/scaleEquipmentStatForFusionLevel'
import { formatItemTierLabel } from '@/lib/items/formatItemTierLabel'
import type { EquipmentSlotEquipCompareDelta } from '@/lib/character/getEquipmentSlotEquipCompareDeltaByStatId'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { EquipmentTooltipContext } from '@/types/items/equipmentTooltipContext'
import type { EquipmentTooltipStatLine } from '@/types/items/equipmentTooltipStatLine'
import type { Item } from '@/types/items/item'

function tooltipLine(text: string): EquipmentTooltipStatLine {
  return { text }
}

function resolveEquipCompareDeltas(
  item: Item,
  context: EquipmentTooltipContext,
): Map<CharacterItemStatId, EquipmentSlotEquipCompareDelta> | undefined {
  if (item.type !== 'equipment' || !context.equipCompare) {
    return undefined
  }

  return getEquipmentSlotEquipCompareDeltaByStatId(
    context.equipCompare.equippedItem,
    item,
    context.itemsById,
  )
}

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
      stats: [tooltipLine(formatCharacterItemStatBonusTooltipLine(item.bonus))],
    }
  }

  if (item.type === 'enchantment') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel: 'Enchantment',
      stats: item.bonuses.map((bonus) =>
        tooltipLine(formatCharacterItemStatBonusTooltipLine(bonus)),
      ),
      infoLines: [`Valid on: ${item.equipment.join(', ')}`],
    }
  }

  if (item.type === 'consumable') {
    return {
      name: item.name,
      rarity: 'common',
      tierLabel: 'Consumable',
      stats: [tooltipLine(formatConsumableRestoreLine(item))],
    }
  }

  if (item.type !== 'equipment') {
    return {
      name: item.name,
      rarity: 'common',
      stats: [],
    }
  }

  const deltasByStatId = resolveEquipCompareDeltas(item, context)
  const tierLabel = formatItemTierLabel(item.tier) ?? undefined
  const fusionStatIncreasePercent = defaultGameConfig.equipment.fusionStatIncreasePercent
  const gemSlotLineTexts = buildEquipmentGemSlotTooltipLines(
    item,
    context.itemsById,
    fusionStatIncreasePercent,
  )
  const enchantmentStatTexts = buildEquipmentEnchantmentTooltipLines(item, context.itemsById)
  const scaledAttributes = getFusionScaledEquipmentPrimaryAttributes(
    item,
    fusionStatIncreasePercent,
  )
  const stats: EquipmentTooltipStatLine[] = []
  const shownStatIds = new Set<CharacterItemStatId>()

  if (scaledAttributes.str !== undefined && scaledAttributes.str > 0) {
    shownStatIds.add('str')
    stats.push(
      buildEquipmentTooltipStatLine(`+${scaledAttributes.str} STR`, 'str', deltasByStatId),
    )
  }
  if (scaledAttributes.sta !== undefined && scaledAttributes.sta > 0) {
    shownStatIds.add('sta')
    stats.push(
      buildEquipmentTooltipStatLine(`+${scaledAttributes.sta} STA`, 'sta', deltasByStatId),
    )
  }
  if (scaledAttributes.int !== undefined && scaledAttributes.int > 0) {
    shownStatIds.add('int')
    stats.push(
      buildEquipmentTooltipStatLine(`+${scaledAttributes.int} INT`, 'int', deltasByStatId),
    )
  }
  if (scaledAttributes.dex !== undefined && scaledAttributes.dex > 0) {
    shownStatIds.add('dex')
    stats.push(
      buildEquipmentTooltipStatLine(`+${scaledAttributes.dex} DEX`, 'dex', deltasByStatId),
    )
  }

  for (const bonus of getFusionScaledEquipmentBonuses(item, fusionStatIncreasePercent)) {
    shownStatIds.add(bonus.stat)
    stats.push(
      buildEquipmentTooltipStatLine(
        formatCharacterItemStatBonusTooltipLine(bonus),
        bonus.stat,
        deltasByStatId,
      ),
    )
  }

  const gemSlotLines = gemSlotLineTexts.map((line, slotIndex) => {
    if (line === emptyEquipmentGemSlotTooltipLabel) {
      return tooltipLine(line)
    }

    const gemId = item.gems[slotIndex]
    const gemItem = gemId ? context.itemsById[gemId] : undefined
    const compareStatId = gemItem?.type === 'gem' ? gemItem.bonus.stat : null
    if (compareStatId) {
      shownStatIds.add(compareStatId)
    }

    return buildEquipmentTooltipStatLine(line, compareStatId, deltasByStatId)
  })

  const enchantmentStatLines = enchantmentStatTexts.map((line, lineIndex) => {
    const enchantmentItem =
      item.enchantment !== undefined ? context.itemsById[item.enchantment] : undefined
    const bonus =
      enchantmentItem?.type === 'enchantment' ? enchantmentItem.bonuses[lineIndex] : undefined
    const compareStatId = bonus?.stat ?? null
    if (compareStatId) {
      shownStatIds.add(compareStatId)
    }

    return buildEquipmentTooltipStatLine(line, compareStatId, deltasByStatId)
  })

  appendEquipCompareMissingStatLossLines(stats, shownStatIds, deltasByStatId)

  return {
    name: formatEquipmentDisplayName(item, context.itemsById),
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