import { defaultCharacterClassId } from '@/config/default/loaders/classes'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { createStartingAttributes } from '@/lib/character/createStartingAttributes'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'

/** Starter character; default class comes from `classes.yaml`. */
export function createInitialCharacter(): Character {
  const attributes = createStartingAttributes()

  const character = recalculateCharacterCombatStats({
    name: 'Nyssario',
    classId: defaultCharacterClassId,
    subclassId: null,
    level: 1,
    exp: 0,
    baseExp: 100,
    expConst: 1.1,
    str: attributes.str,
    sta: attributes.sta,
    int: attributes.int,
    dex: attributes.dex,
    baseHp: 100,
    hpConst: 1.05,
    hp: 100,
    totalHp: 100,
    resourceConst: 1.05,
    resource: 100,
    totalResource: 100,
    baseAtk: 10,
    atkConst: 1.05,
    atk: 10,
    lowAtk: 0.8,
    highAtk: 1.2,
    baseDef: 0,
    defConst: 1.05,
    def: 0,
    baseSpeed: 800,
    baseCritRate: 0,
    baseCritDamage: 0.3,
    baseAtkSpeed: 0,
    baseAbsorb: 0,
    baseBloodsuck: 0,
    atkSpeed: 0,
    critRate: 0,
    critDamage: 0.3,
    blockRate: 0,
    absorb: 0,
    shield: 0,
    bloodsuck: 0,
    baseTravelSpeed: 10,
    travelSpeed: 10,
    equipment: createEmptyEquipment(),
    mapLocation: { ...defaultCharacterMapLocation },
  })

  return {
    ...character,
    hp: character.totalHp,
    resource: character.totalResource,
  }
}
