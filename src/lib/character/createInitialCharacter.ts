import { starterWingsEquipped } from '@/app/starterWingsEquipped'
import { defaultCharacterClassId } from '@/config/default/loaders/classes'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'
import { applyCharacterWornEquipmentItem } from '@/lib/character/applyCharacterWornEquipmentItem'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { createStartingAttributes } from '@/lib/character/createStartingAttributes'
import { equipmentWingsSlotId } from '@/lib/character/equipmentSlotIds'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import { instantiateItemFromTemplate } from '@/lib/items/instantiateItemFromTemplate'
import type { Character } from '@/types/character/character'
import type { EquipmentItem } from '@/types/items/item'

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

  let withFullHp: Character = {
    ...character,
    hp: character.totalHp,
    resource: character.totalResource,
  }

  if (starterWingsEquipped) {
    const wings = instantiateItemFromTemplate('rapid-angel-wings', defaultItemsById)
    if (wings?.type === 'equipment' && wings.subtype === 'wings') {
      withFullHp = applyCharacterWornEquipmentItem(
        withFullHp,
        equipmentWingsSlotId,
        wings as EquipmentItem,
      )
      withFullHp = {
        ...withFullHp,
        hp: withFullHp.totalHp,
        resource: withFullHp.totalResource,
      }
    }
  }

  return withFullHp
}
