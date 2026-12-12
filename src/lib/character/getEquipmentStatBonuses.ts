import { addCharacterStatBonusesToTotals } from '@/lib/character/addCharacterStatBonusesToTotals'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import { getEffectiveEquipmentItem } from '@/lib/items/getEffectiveEquipmentItem'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { Item } from '@/types/items/item'

function addEquipmentItemBonuses(
  totals: CharacterBonusStatTotals,
  item: Extract<Item, { type: 'equipment' }>,
  itemsById: Record<string, Item>,
): void {
  if (item.str !== undefined) {
    totals.str += item.str
  }
  if (item.sta !== undefined) {
    totals.sta += item.sta
  }
  if (item.int !== undefined) {
    totals.int += item.int
  }
  if (item.dex !== undefined) {
    totals.dex += item.dex
  }

  for (const gemId of item.gems) {
    const gemItem = itemsById[gemId]
    if (gemItem?.type === 'gem') {
      totals[gemItem.bonus.stat] += gemItem.bonus.value
    }
  }

  if (item.enchantment !== undefined) {
    const enchantmentItem = itemsById[item.enchantment]
    if (enchantmentItem?.type === 'enchantment') {
      addCharacterStatBonusesToTotals(totals, enchantmentItem.bonuses)
    }
  }
}

/** Sums STR/STA/INT/DEX from gear plus all socketed gem bonuses from worn equipment. */
export function getEquipmentStatBonuses(
  equipment: CharacterEquipment,
  itemsById: Record<string, Item>,
): CharacterBonusStatTotals {
  const totals = createEmptyCharacterBonusStatTotals()

  for (const slotId of equipmentSlotIds) {
    const slot = equipment[slotId]
    if (slot === null) {
      continue
    }

    const baseItem = itemsById[slot.itemId]
    if (!baseItem || baseItem.type !== 'equipment') {
      continue
    }

    const item = getEffectiveEquipmentItem(baseItem, slot.equipmentCustomization)
    addEquipmentItemBonuses(totals, item, itemsById)
  }

  return totals
}