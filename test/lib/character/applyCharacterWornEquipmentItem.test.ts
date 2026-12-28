import { describe, expect, it } from 'vitest'
import { applyCharacterWornEquipmentItem } from '@/lib/character/applyCharacterWornEquipmentItem'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { testEquipmentInstance } from '../../helpers/inventoryTestFixtures'

describe('applyCharacterWornEquipmentItem', () => {
  it('replaces the worn item and recalculates stats', () => {
    const character = createInitialCharacter()
    const helmet = testEquipmentInstance('helmet', {
      str: 0,
      int: 25,
      gems: [],
      enchantment: undefined,
    })

    const next = applyCharacterWornEquipmentItem(character, 'head', helmet)

    expect(next.equipment.head?.item.id).toBe('helmet')
    expect(next.atk).toBeGreaterThan(character.atk)
  })
})
