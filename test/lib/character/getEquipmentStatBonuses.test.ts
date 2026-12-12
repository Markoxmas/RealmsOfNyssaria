import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { getEquipmentStatBonuses } from '@/lib/character/getEquipmentStatBonuses'

describe('getEquipmentStatBonuses', () => {
  it('sums item attributes and socketed gem bonuses', () => {
    const equipment = createEmptyEquipment()
    equipment.head = { itemId: 'helmet' }

    expect(getEquipmentStatBonuses(equipment, defaultItemsById)).toMatchObject({
      str: 10,
      sta: 10,
      critDamage: 0,
    })
  })

  it('includes gem combat stats from other slots', () => {
    const equipment = createEmptyEquipment()
    equipment.chest = { itemId: 'chest' }

    const bonuses = getEquipmentStatBonuses(equipment, defaultItemsById)

    expect(bonuses.str).toBe(10)
    expect(bonuses.critDamage).toBeCloseTo(0.11)
    expect(bonuses.bloodsuck).toBeCloseTo(0.05)
  })

  it('adds bonuses from an applied enchantment', () => {
    const equipment = createEmptyEquipment()
    equipment.mainHand = { itemId: 'sword' }

    const bonuses = getEquipmentStatBonuses(equipment, defaultItemsById)

    expect(bonuses.atk).toBe(8)
    expect(bonuses.critRate).toBeCloseTo(0.03)
  })
})