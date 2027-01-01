import { defaultGameConfig } from '@/config/default/loaders/game'
import { addCharacterItemStatBonusToContributions } from '@/lib/character/addCharacterItemStatBonusToContributions'
import {
  getFusionScaledEquipmentBonuses,
  getFusionScaledEquipmentPrimaryAttributes,
} from '@/lib/upgrade/scaleEquipmentStatForFusionLevel'
import { scaleSocketedGemBonusForFusion } from '@/lib/upgrade/scaleSocketedGemBonusForFusion'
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
  fusionStatIncreasePercent: number,
): void {
  const scaledAttributes = getFusionScaledEquipmentPrimaryAttributes(
    item,
    fusionStatIncreasePercent,
  )
  if (scaledAttributes.str !== undefined) {
    bonuses.str += scaledAttributes.str
  }
  if (scaledAttributes.sta !== undefined) {
    bonuses.sta += scaledAttributes.sta
  }
  if (scaledAttributes.int !== undefined) {
    bonuses.int += scaledAttributes.int
  }
  if (scaledAttributes.dex !== undefined) {
    bonuses.dex += scaledAttributes.dex
  }

  for (const bonus of getFusionScaledEquipmentBonuses(item, fusionStatIncreasePercent)) {
    addCharacterItemStatBonusToContributions(bonuses, ratings, bonus)
  }

  for (const gemId of item.gems) {
    const gemItem = itemsById[gemId]
    if (gemItem?.type === 'gem') {
      addCharacterItemStatBonusToContributions(
        bonuses,
        ratings,
        scaleSocketedGemBonusForFusion(gemItem.bonus, item, fusionStatIncreasePercent),
      )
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
  fusionStatIncreasePercent: number = defaultGameConfig.equipment.fusionStatIncreasePercent,
): EquipmentStatContributions {
  const bonuses = createEmptyCharacterBonusStatTotals()
  const ratings = createEmptyCharacterRatingStatTotals()
  addEquipmentItemContributions(bonuses, ratings, item, itemsById, fusionStatIncreasePercent)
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

    addEquipmentItemContributions(
      bonuses,
      ratings,
      slot.item,
      itemsById,
      defaultGameConfig.equipment.fusionStatIncreasePercent,
    )
  }

  return { bonuses, ratings }
}