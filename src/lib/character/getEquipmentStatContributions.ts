import { addCharacterItemStatBonusToContributions } from '@/lib/character/addCharacterItemStatBonusToContributions'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createEmptyCharacterRatingStatTotals } from '@/lib/character/createEmptyCharacterRatingStatTotals'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'
import type { Item } from '@/types/items/item'

export type EquipmentStatContributions = {
  bonuses: CharacterBonusStatTotals
  ratings: CharacterRatingStatTotals
}

function addEquipmentItemContributions(
  bonuses: CharacterBonusStatTotals,
  ratings: CharacterRatingStatTotals,
  item: Extract<Item, { type: 'equipment' }>,
  itemsById: Record<string, Item>,
): void {
  if (item.str !== undefined) {
    bonuses.str += item.str
  }
  if (item.sta !== undefined) {
    bonuses.sta += item.sta
  }
  if (item.int !== undefined) {
    bonuses.int += item.int
  }
  if (item.dex !== undefined) {
    bonuses.dex += item.dex
  }

  for (const bonus of item.bonuses) {
    addCharacterItemStatBonusToContributions(bonuses, ratings, bonus)
  }

  for (const gemId of item.gems) {
    const gemItem = itemsById[gemId]
    if (gemItem?.type === 'gem') {
      addCharacterItemStatBonusToContributions(bonuses, ratings, gemItem.bonus)
    }
  }

  if (item.enchantment !== undefined) {
    const enchantmentItem = itemsById[item.enchantment]
    if (enchantmentItem?.type === 'enchantment') {
      for (const bonus of enchantmentItem.bonuses) {
        addCharacterItemStatBonusToContributions(bonuses, ratings, bonus)
      }
    }
  }
}

/** Flat bonuses and ratings from one equipment instance (base stats, item bonuses, gems, enchant). */
export function getEquipmentItemStatContributions(
  item: Extract<Item, { type: 'equipment' }>,
  itemsById: Record<string, Item>,
): EquipmentStatContributions {
  const bonuses = createEmptyCharacterBonusStatTotals()
  const ratings = createEmptyCharacterRatingStatTotals()
  addEquipmentItemContributions(bonuses, ratings, item, itemsById)
  return { bonuses, ratings }
}

/** Sums flat bonuses and secondary ratings from worn gear, gems, and enchantments. */
export function getEquipmentStatContributions(
  equipment: CharacterEquipment,
  itemsById: Record<string, Item>,
): EquipmentStatContributions {
  const bonuses = createEmptyCharacterBonusStatTotals()
  const ratings = createEmptyCharacterRatingStatTotals()

  for (const slotId of equipmentSlotIds) {
    const slot = equipment[slotId]
    if (slot === null) {
      continue
    }

    addEquipmentItemContributions(bonuses, ratings, slot.item, itemsById)
  }

  return { bonuses, ratings }
}