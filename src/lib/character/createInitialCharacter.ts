import { starterMageCombatReadyEnabled } from '@/app/starterMageCombatReadyEnabled'
import {
  starterNearMaxLevelEnabled,
  starterNearMaxLevelMonkeyExp,
  starterNearMaxLevelMonkeyKillsToLevel,
} from '@/app/starterNearMaxLevelEnabled'
import { defaultCharacterClassId } from '@/config/default/loaders/classes'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { advanceCharacterToLevel } from '@/lib/character/advanceCharacterToLevel'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { createStartingAttributes } from '@/lib/character/createStartingAttributes'
import { getGameClass } from '@/lib/character/getGameClass'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'

/** Starter character; default class comes from `classes.yaml`. */
export function createInitialCharacter(): Character {
  const classId = defaultCharacterClassId
  const gameClass = getGameClass(classId)
  const { starting } = gameClass
  const { maxLevel, baseExp, expConst } = defaultGameConfig.character.leveling
  const baseTravelSpeed = defaultGameConfig.travel.referenceTravelSpeed
  const attributes = createStartingAttributes(classId)

  const character = recalculateCharacterCombatStats({
    name: 'Nyssario',
    classId,
    subclassId: starterMageCombatReadyEnabled && classId === 'mage' ? 'dark-mage' : null,
    level: 1,
    exp: 0,
    baseExp,
    expConst,
    str: attributes.str,
    sta: attributes.sta,
    int: attributes.int,
    dex: attributes.dex,
    baseHp: starting.baseHp,
    hpConst: starting.hpConst,
    hp: starting.baseHp,
    totalHp: starting.baseHp,
    resourceConst: starting.resourceConst,
    resource: starting.baseHp,
    totalResource: starting.baseHp,
    baseAtk: starting.baseAtk,
    atkConst: starting.atkConst,
    atk: starting.baseAtk,
    lowAtk: starting.lowAtk,
    highAtk: starting.highAtk,
    baseDef: starting.baseDef,
    defConst: starting.defConst,
    def: starting.baseDef,
    baseCritRate: starting.baseCritRate,
    baseCritDamage: starting.baseCritDamage,
    baseAtkSpeed: starting.baseAtkSpeed,
    baseAbsorb: starting.baseAbsorb,
    baseBloodsuck: starting.baseBloodsuck,
    atkSpeed: starting.baseAtkSpeed,
    critRate: starting.baseCritRate,
    critDamage: starting.baseCritDamage,
    blockRate: 0,
    absorb: starting.baseAbsorb,
    shield: 0,
    bloodsuck: starting.baseBloodsuck,
    baseTravelSpeed,
    travelSpeed: baseTravelSpeed,
    killExpRate: 0,
    killGoldRate: 0,
    equipment: createEmptyEquipment(),
    mapLocation: { ...defaultCharacterMapLocation },
  })

  let next: Character = {
    ...character,
    hp: character.totalHp,
    resource: character.totalResource,
  }

  if (!starterNearMaxLevelEnabled) {
    return next
  }

  const nearMaxLevel = Math.max(1, maxLevel - 1)
  next = advanceCharacterToLevel(next, nearMaxLevel)

  const expToReachMaxLevel = expRequiredForLevel(baseExp, expConst, nearMaxLevel)
  const expFromMonkeys =
    starterNearMaxLevelMonkeyExp * starterNearMaxLevelMonkeyKillsToLevel
  const starterExp = Math.max(0, expToReachMaxLevel - expFromMonkeys)

  return {
    ...next,
    exp: starterExp,
  }
}