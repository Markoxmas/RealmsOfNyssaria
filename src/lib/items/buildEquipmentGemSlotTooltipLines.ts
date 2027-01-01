import { formatCharacterItemStatBonusTooltipLine } from '@/lib/items/formatCharacterItemStatBonus'
import { scaleSocketedGemBonusForFusion } from '@/lib/upgrade/scaleSocketedGemBonusForFusion'
import type { EquipmentItem, Item } from '@/types/items/item'

export const emptyEquipmentGemSlotTooltipLabel = '<empty>'

/** One line per socket: gem stat bonus when socketed, otherwise `<empty>`. */
export function buildEquipmentGemSlotTooltipLines(
  item: EquipmentItem,
  itemsById: Record<string, Item>,
  fusionStatIncreasePercent = 0,
): string[] {
  if (item.gemSlots === 0) {
    return []
  }

  const lines: string[] = []
  for (let slotIndex = 0; slotIndex < item.gemSlots; slotIndex += 1) {
    const gemId = item.gems[slotIndex]
    if (gemId === undefined) {
      lines.push(emptyEquipmentGemSlotTooltipLabel)
      continue
    }

    const gemItem = itemsById[gemId]
    if (gemItem?.type !== 'gem') {
      lines.push(emptyEquipmentGemSlotTooltipLabel)
      continue
    }

    lines.push(
      formatCharacterItemStatBonusTooltipLine(
        scaleSocketedGemBonusForFusion(gemItem.bonus, item, fusionStatIncreasePercent),
      ),
    )
  }

  return lines
}