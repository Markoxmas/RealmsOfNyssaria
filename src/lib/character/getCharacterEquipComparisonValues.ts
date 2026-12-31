import { defaultItemsById } from '@/config/default/loaders/items'
import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { getEquipmentStatContributions } from '@/lib/character/getEquipmentStatContributions'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterEquipComparisonValues } from '@/types/character/characterEquipComparisonValues'

/** Fully recalculated combat snapshot used for equip before/after diffs. */
export function getCharacterEquipComparisonValues(
  character: Character,
  extraBonuses: CharacterBonusStatTotals = createEmptyCharacterBonusStatTotals(),
): CharacterEquipComparisonValues {
  const recalced = recalculateCharacterCombatStats(character, extraBonuses)
  const contributions = getEquipmentStatContributions(recalced.equipment, defaultItemsById)
  const bonuses = { ...contributions.bonuses }
  addCharacterBonusStatTotals(bonuses, extraBonuses)

  const effective = getEffectiveAttributes({
    str: recalced.str,
    sta: recalced.sta,
    int: recalced.int,
    dex: recalced.dex,
    bonuses: {
      str: bonuses.str,
      sta: bonuses.sta,
      int: bonuses.int,
      dex: bonuses.dex,
    },
  })

  return {
    str: effective.str,
    sta: effective.sta,
    int: effective.int,
    dex: effective.dex,
    atk: recalced.atk,
    def: recalced.def,
    totalHp: recalced.totalHp,
    critRate: recalced.critRate,
    critDamage: recalced.critDamage,
    blockRate: recalced.blockRate,
    absorb: recalced.absorb,
    bloodsuck: recalced.bloodsuck,
    atkSpeed: recalced.atkSpeed,
    travelSpeed: recalced.travelSpeed,
  }
}