import { describe, expect, it } from 'vitest'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { startingAttributeValue } from '@/lib/character/startingAttributeValue'

describe('createInitialCharacter', () => {
  it('creates a level-1 warrior with full hp and computed combat stats', () => {
    const character = createInitialCharacter()

    expect(character.name).toBe('Nyssario')
    expect(character.classId).toBe('mage')
    expect(character.subclassId).toBeNull()
    expect(character.level).toBe(1)
    expect(character.str).toBe(startingAttributeValue)
    expect(character.hp).toBe(character.totalHp)
    expect(character.atk).toBeGreaterThan(0)
    expect(character.baseTravelSpeed).toBe(10)
    expect(character.travelSpeed).toBeGreaterThan(character.baseTravelSpeed)
    expect(character.equipment.wings?.item.id).toBe('rapid-angel-wings')
    expect(character.mapLocation).toEqual(defaultCharacterMapLocation)
  })
})
