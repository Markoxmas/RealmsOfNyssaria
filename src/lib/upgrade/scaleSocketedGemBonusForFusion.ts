import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import { getEquipmentFusionLevel } from '@/lib/upgrade/getEquipmentFusionCap'
import { scaleEquipmentStatForFusionLevel } from '@/lib/upgrade/scaleEquipmentStatForFusionLevel'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'
import type { EquipmentItem } from '@/types/items/item'

/**
 * Rating stats from gems socketed on a piece scale with fusion (ferocity, vampirism, etc.).
 * Other gem stats and enchantments are unchanged.
 */
export function scaleSocketedGemBonusForFusion(
  bonus: CharacterItemStatBonus,
  equipment: EquipmentItem,
  fusionStatIncreasePercent: number,
): CharacterItemStatBonus {
  if (!isCharacterRatingStatId(bonus.stat)) {
    return bonus
  }

  return {
    stat: bonus.stat,
    value: scaleEquipmentStatForFusionLevel(
      bonus.value,
      getEquipmentFusionLevel(equipment),
      fusionStatIncreasePercent,
    ),
  }
}