import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultItemsById } from '@/config/default/loaders/items'
import { addCharacterBonusStatTotals } from '@/lib/character/addCharacterBonusStatTotals'
import { addCharacterRatingStatTotals } from '@/lib/character/addCharacterRatingStatTotals'
import {
  clampCharacterAbsorbFraction,
  clampCharacterAtkSpeedFraction,
  clampCharacterBlockRateFraction,
  clampCharacterCritRateFraction,
  clampCharacterNonNegativeFraction,
} from '@/lib/character/clampCharacterDerivedCombatFraction'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'
import { calculateCharacterTotalResource } from '@/lib/character/calculateCharacterTotalResource'
import { convertCharacterRatingTotalsToCombatFractions } from '@/lib/character/convertCharacterRatingTotalsToCombatFractions'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createEmptyCharacterRatingStatTotals } from '@/lib/character/createEmptyCharacterRatingStatTotals'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'
import { getEquipmentStatContributions } from '@/lib/character/getEquipmentStatContributions'
import type { Character } from '@/types/character/character'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterRatingStatTotals } from '@/types/character/characterRatingStatTotals'
import type { CharacterKillRewardRateTotals } from '@/types/character/characterKillRewardRateTotals'
/** Recomputes combat stats from level, bases, attributes, equipment, gems, and extra bonuses. */
export function recalculateCharacterCombatStats<T extends Character>(
  character: T,
  extraBonuses: CharacterBonusStatTotals = createEmptyCharacterBonusStatTotals(),
  extraRatings: CharacterRatingStatTotals = createEmptyCharacterRatingStatTotals(),
  extraKillRewardRates?: CharacterKillRewardRateTotals,
): T {
  const resolvedKillRewardRates =
    extraKillRewardRates ??
    ({
      killExpRate: character.killExpRate ?? 0,
      killGoldRate: character.killGoldRate ?? 0,
    } satisfies CharacterKillRewardRateTotals)

  const equipmentContributions = getEquipmentStatContributions(
    character.equipment,
    defaultItemsById,
  )
  const bonuses = equipmentContributions.bonuses
  const ratings = equipmentContributions.ratings
  addCharacterBonusStatTotals(bonuses, extraBonuses)
  addCharacterRatingStatTotals(ratings, extraRatings)

  const fromRatings = convertCharacterRatingTotalsToCombatFractions(
    ratings,
    defaultGameConfig.character.ratingPerPercent,
  )
  const effective = getEffectiveAttributes({
    str: character.str,
    sta: character.sta,
    int: character.int,
    dex: character.dex,
    bonuses: {
      str: bonuses.str,
      sta: bonuses.sta,
      int: bonuses.int,
      dex: bonuses.dex,
    },
  })

  const totalHp = calculateCharacterTotalHp({
    baseHp: character.baseHp,
    hpConst: character.hpConst,
    level: character.level,
    sta: effective.sta,
  })
  const totalResource = calculateCharacterTotalResource({
    classId: character.classId,
    resourceConst: character.resourceConst,
    level: character.level,
    str: effective.str,
    sta: effective.sta,
    int: effective.int,
    dex: effective.dex,
  })
  const atk =
    calculateCharacterAtk({
      classId: character.classId,
      str: effective.str,
      sta: effective.sta,
      int: effective.int,
      dex: effective.dex,
      baseAtk: character.baseAtk,
      atkConst: character.atkConst,
      level: character.level,
    }) + bonuses.atk
  const def =
    calculateCharacterDef({
      baseDef: character.baseDef,
      defConst: character.defConst,
      level: character.level,
      sta: effective.sta,
    }) + bonuses.def
  const hp = Math.min(character.hp, totalHp)
  const resource = Math.min(character.resource, totalResource)

  return {
    ...character,
    totalHp,
    hp,
    totalResource,
    resource,
    atk,
    def,
    atkSpeed: clampCharacterAtkSpeedFraction(
      character.baseAtkSpeed + fromRatings.atkSpeed + bonuses.atkSpeed,
    ),
    critRate: clampCharacterCritRateFraction(
      character.baseCritRate + fromRatings.critRate + bonuses.critRate,
    ),
    critDamage: clampCharacterNonNegativeFraction(
      character.baseCritDamage + fromRatings.critDamage + bonuses.critDamage,
    ),
    blockRate: clampCharacterBlockRateFraction(fromRatings.blockRate),
    absorb: clampCharacterAbsorbFraction(
      character.baseAbsorb + fromRatings.absorb + bonuses.absorb,
    ),
    bloodsuck: clampCharacterNonNegativeFraction(
      character.baseBloodsuck + fromRatings.bloodsuck + bonuses.bloodsuck,
    ),
    travelSpeed: character.baseTravelSpeed + bonuses.travelSpeed,
    killExpRate: resolvedKillRewardRates.killExpRate,
    killGoldRate: resolvedKillRewardRates.killGoldRate,
  }
}