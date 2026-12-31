import { describe, expect, it } from 'vitest'
import { defaultPetsConfig } from '@/config/default/loaders/pets'
import petsReducer, {
  petLoadoutDropped,
  petUnlocked,
  selectOwnedPets,
  selectPetLoadout,
} from '@/features/pets/petsSlice'
import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'
import { createInitialPetsState } from '@/lib/pets/createInitialPetsState'
import type { PetLoadout } from '@/types/pets/petLoadout'

describe('petsReducer', () => {
  it('starts with every configured pet owned for testing', () => {
    const state = createInitialPetsState()

    expect(state.ownedPetIds).toHaveLength(defaultPetsConfig.pets.length)
    expect(state.loadout).toEqual(createEmptyPetLoadout())
  })

  it('adds a pet when petUnlocked is dispatched', () => {
    const initial = { ownedPetIds: [] as string[], loadout: createEmptyPetLoadout() }
    const next = petsReducer(initial, petUnlocked({ petId: 'ember-kit' }))

    expect(next.ownedPetIds).toEqual(['ember-kit'])
  })

  it('updates loadout when petLoadoutDropped is dispatched', () => {
    const initial = createInitialPetsState()
    const next = petsReducer(
      initial,
      petLoadoutDropped({
        drag: { source: 'roster', petId: 'ember-kit' },
        target: { kind: 'slot', slotIndex: 0 },
      }),
    )

    expect(next.loadout[0]).toBe('ember-kit')
  })
})

describe('pet selectors', () => {
  const loadout: PetLoadout = ['ember-kit', null, 'iron-beetle']
  const state = {
    pets: {
      ownedPetIds: ['ember-kit', 'iron-beetle'],
      loadout,
    },
  }

  it('selectPetLoadout returns stored slots', () => {
    expect(selectPetLoadout(state)).toEqual(['ember-kit', null, 'iron-beetle'])
  })

  it('selectOwnedPets resolves config pets in unlock order', () => {
    expect(selectOwnedPets(state).map((pet) => pet.id)).toEqual(['ember-kit', 'iron-beetle'])
  })
})