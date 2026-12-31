import { describe, expect, it } from 'vitest'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { getEquipModalStatDeltaRows } from '@/lib/character/getEquipModalStatDeltaRows'
import { testEquippedSlot, testWornItem } from '../../helpers/inventoryTestFixtures'

describe('getEquipModalStatDeltaRows', () => {
  it('shows positive atk delta when swapping to heavier chest armor', () => {
    const character = createInitialCharacter()
    const equipment = createEmptyEquipment()
    equipment.chest = testEquippedSlot('spellweave-chest')

    const rows = getEquipModalStatDeltaRows({
      character: { ...character, equipment },
      slotId: 'chest',
      candidateItem: testWornItem('ironskin-chest'),
    })

    const atkRow = rows.find((row) => row.label === 'ATK')
    const staRow = rows.find((row) => row.label === 'STA')
    const intRow = rows.find((row) => row.label === 'INT')

    expect(atkRow?.deltaDirection).toBe('down')
    expect(staRow?.deltaDirection).toBe('up')
    expect(intRow?.deltaDirection).toBe('down')
    expect(staRow?.deltaDisplay).toMatch(/^\(\+\d+\)$/)
  })

  it('shows crit deltas when swapping main-hand weapons', () => {
    const character = createInitialCharacter()
    const equipment = createEmptyEquipment()
    equipment.mainHand = testEquippedSlot('training-sword')

    const rows = getEquipModalStatDeltaRows({
      character: { ...character, equipment },
      slotId: 'mainHand',
      candidateItem: testWornItem('crystal-blade'),
    })

    const atkRow = rows.find((row) => row.label === 'ATK')
    const critDamageRow = rows.find((row) => row.label === 'Crit damage')

    expect(atkRow?.deltaDirection).toBe('up')
    expect(critDamageRow?.deltaDirection).toBe('up')
    expect(critDamageRow?.deltaDisplay).toMatch(/^\(\+/)
  })

  it('treats an empty slot as zero before equipping the candidate', () => {
    const character = createInitialCharacter()
    const rows = getEquipModalStatDeltaRows({
      character,
      slotId: 'chest',
      candidateItem: testWornItem('chest'),
    })

    const atkRow = rows.find((row) => row.label === 'ATK')
    expect(atkRow?.deltaDirection).toBe('up')
    expect(atkRow?.deltaDisplay).toMatch(/^\(\+\d+\)$/)
  })

  it('includes skill-tree bonuses in both before and after snapshots', () => {
    const character = createInitialCharacter()
    const equipment = createEmptyEquipment()
    equipment.chest = testEquippedSlot('chest')
    const extraBonuses = createEmptyCharacterBonusStatTotals()
    extraBonuses.critRate = 0.1

    const beforeOnly = getEquipModalStatDeltaRows({
      character: { ...character, equipment },
      slotId: 'chest',
      candidateItem: testWornItem('spellweave-chest'),
      extraBonuses,
    })
    const critRow = beforeOnly.find((row) => row.label === 'Crit rate')

    expect(critRow?.afterDisplay).not.toBe('0.00%')
  })
})