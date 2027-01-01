import { getEquipmentFusionLevel } from '@/lib/upgrade/getEquipmentFusionCap'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'
import type { EquipmentItem } from '@/types/items/item'

/** Applies per-fusion % growth to a single integer stat; result is rounded down. */
export function scaleEquipmentStatForFusionLevel(
  baseValue: number,
  fusionLevel: number,
  fusionStatIncreasePercent: number,
): number {
  if (fusionLevel <= 0 || fusionStatIncreasePercent <= 0) {
    return baseValue
  }

  const multiplier = 1 + (fusionLevel * fusionStatIncreasePercent) / 100
  return Math.floor(baseValue * multiplier)
}

export function getFusionScaledEquipmentBonuses(
  item: EquipmentItem,
  fusionStatIncreasePercent: number,
): CharacterItemStatBonus[] {
  const fusionLevel = getEquipmentFusionLevel(item)
  return item.bonuses.map((bonus) => ({
    stat: bonus.stat,
    value: scaleEquipmentStatForFusionLevel(
      bonus.value,
      fusionLevel,
      fusionStatIncreasePercent,
    ),
  }))
}

export function getFusionScaledEquipmentPrimaryAttributes(
  item: EquipmentItem,
  fusionStatIncreasePercent: number,
): {
  str?: number
  sta?: number
  int?: number
  dex?: number
} {
  const fusionLevel = getEquipmentFusionLevel(item)
  const scale = (base: number | undefined) =>
    base === undefined
      ? undefined
      : scaleEquipmentStatForFusionLevel(base, fusionLevel, fusionStatIncreasePercent)

  return {
    str: scale(item.str),
    sta: scale(item.sta),
    int: scale(item.int),
    dex: scale(item.dex),
  }
}