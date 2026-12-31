import { describe, expect, it } from 'vitest'
import { applyPetLoadoutDrop } from '@/lib/pets/applyPetLoadoutDrop'
import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'

describe('applyPetLoadoutDrop', () => {
  it('places a roster pet in the first empty slot when dropping on the bar', () => {
    const next = applyPetLoadoutDrop(
      createEmptyPetLoadout(),
      { source: 'roster', petId: 'ember-kit' },
      { kind: 'bar' },
    )

    expect(next).toEqual(['ember-kit', null, null])
  })

  it('moves a pet between slots and swaps when target is occupied', () => {
    const loadout = applyPetLoadoutDrop(
      ['ember-kit', 'moss-gatherer', null],
      { source: 'loadout', petId: 'ember-kit', slotIndex: 0 },
      { kind: 'slot', slotIndex: 1 },
    )

    expect(loadout).toEqual(['moss-gatherer', 'ember-kit', null])
  })
})