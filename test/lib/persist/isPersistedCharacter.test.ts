import { describe, expect, it } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { isPersistedCharacter } from '@/lib/persist/isPersistedCharacter'
import { isPersistedState } from '@/lib/persist/isPersistedState'
import { minimalPersistedState } from '../../helpers/minimalPersistedState'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('isPersistedCharacter', () => {
  it('accepts a fresh starter character snapshot', () => {
    const character = createInitialCharacter()
    character.level = 9
    expect(isPersistedCharacter(character)).toBe(true)
  })

  it('accepts persisted state that includes character and inventory', () => {
    expect(
      isPersistedState({
        ...minimalPersistedState(),
        character: { character: createInitialCharacter() },
        inventory: { gold: 100, slots: [testInventorySlot('palm-log', 2)] },
      }),
    ).toBe(true)
  })
})