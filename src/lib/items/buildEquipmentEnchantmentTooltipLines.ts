import { formatCharacterItemStatBonusTooltipLine } from '@/lib/items/formatCharacterItemStatBonus'
import type { EquipmentItem, Item } from '@/types/items/item'

/** Stat lines from the equipment piece's applied enchantment, if any. */
export function buildEquipmentEnchantmentTooltipLines(
  item: EquipmentItem,
  itemsById: Record<string, Item>,
): string[] {
  if (item.enchantment === undefined) {
    return []
  }

  const enchantmentItem = itemsById[item.enchantment]
  if (enchantmentItem?.type !== 'enchantment') {
    return []
  }

  return enchantmentItem.bonuses.map((bonus) => formatCharacterItemStatBonusTooltipLine(bonus))
}