import { describe, expect, it } from 'vitest'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import { testEquippedSlot, testEquipmentInstance } from '../../helpers/inventoryTestFixtures'

describe('recalculateCharacterCombatStats', () => {
  it('recomputes atk def and totalHp from attributes', () => {
    const character = createInitialCharacter()
    const bumped = recalculateCharacterCombatStats({
      ...character,
      sta: character.sta + 10,
    })

    expect(bumped.totalHp).toBeGreaterThan(character.totalHp)
    expect(bumped.def).toBeGreaterThan(character.def)
    expect(bumped.hp).toBeLessThanOrEqual(bumped.totalHp)
  })

  it('applies socketed gem bonuses to combat stats when gear is equipped', () => {
    const character = createInitialCharacter()
    const equipment = createEmptyEquipment()
    equipment.chest = {
      item: testEquipmentInstance('chest', {
        str: 0,
        int: 20,
        gems: ['sapphire-of-focus', 'onyx-of-leech', 'garnet-of-strength'],
      }),
    }

    const equipped = recalculateCharacterCombatStats({
      ...character,
      equipment,
    })

    expect(equipped.atk).toBeGreaterThan(character.atk)
    expect(equipped.critDamage).toBeCloseTo(character.baseCritDamage + 0.011)
    expect(equipped.bloodsuck).toBeCloseTo(character.baseBloodsuck + 0.05)
  })

  it('applies enchantment bonuses from equipped gear', () => {
    const character = createInitialCharacter()
    const equipment = createEmptyEquipment()
    equipment.mainHand = testEquippedSlot('sword')

    const equipped = recalculateCharacterCombatStats({
      ...character,
      equipment,
    })

    expect(equipped.atk).toBeGreaterThan(character.atk + 5)
    expect(equipped.critRate).toBeCloseTo(character.baseCritRate + 0.03)
    expect(equipped.absorb).toBeCloseTo(character.baseAbsorb)
  })

  it('applies extra skill-tree bonuses on top of equipment bonuses', () => {
    const character = createInitialCharacter()
    const extraBonuses = createEmptyCharacterBonusStatTotals()
    extraBonuses.critRate = 0.2
    extraBonuses.critDamage = 0.4

    const next = recalculateCharacterCombatStats(character, extraBonuses)

    expect(next.critRate).toBeCloseTo(character.baseCritRate + 0.2)
    expect(next.critDamage).toBeCloseTo(character.baseCritDamage + 0.4)
  })
})
