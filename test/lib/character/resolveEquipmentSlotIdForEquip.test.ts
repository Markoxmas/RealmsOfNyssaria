import { describe, expect, it } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { resolveEquipmentSlotIdForEquip } from '@/lib/character/resolveEquipmentSlotIdForEquip'
import { defaultItemsById } from '@/config/default/loaders/items'
import type { EquipmentItem } from '@/types/items/item'

function equipmentTemplate(itemId: string): EquipmentItem {
  const item = defaultItemsById[itemId]
  if (!item || item.type !== 'equipment') {
    throw new Error(`Expected equipment template "${itemId}"`)
  }
  return item
}

describe('resolveEquipmentSlotIdForEquip', () => {
  it('maps body slot subtype to the same equipment slot id', () => {
    const helmet = equipmentTemplate('helmet')
    const character = createInitialCharacter()

    expect(
      resolveEquipmentSlotIdForEquip(helmet, character.equipment, character.classId, character.level),
    ).toBe('head')
  })

  it('prefers an empty ring slot', () => {
    const ring = equipmentTemplate('ring')
    const character = createInitialCharacter()
    character.equipment = createEmptyEquipment()
    character.equipment.ring1 = null
    character.equipment.ring2 = null

    expect(
      resolveEquipmentSlotIdForEquip(ring, character.equipment, character.classId, character.level),
    ).toBe('ring1')
  })

  it('returns null when class cannot equip the item', () => {
    const bow = equipmentTemplate('bow')
    const character = createInitialCharacter()

    expect(
      resolveEquipmentSlotIdForEquip(bow, character.equipment, character.classId, character.level),
    ).toBeNull()
  })
})