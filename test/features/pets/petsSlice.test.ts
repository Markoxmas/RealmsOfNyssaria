import { describe, expect, it } from 'vitest'
import { defaultPetsConfig } from '@/config/default/loaders/pets'
import petsReducer, {
  petBuffAbilityToggled,
  petCollectAbilityToggled,
  petLoadoutDropped,
  petUnlocked,
  selectOwnedPets,
  selectPetLoadout,
} from '@/features/pets/petsSlice'
import { formatActivePetBuffAbilityKey } from '@/types/pets/activePetBuffAbilityKey'
import { createEmptyPetLoadout } from '@/lib/pets/createEmptyPetLoadout'
import { createInitialPetsState } from '@/lib/pets/createInitialPetsState'
import type { PetLoadout } from '@/types/pets/petLoadout'

describe('petsReducer', () => {
  it('starts with every configured pet owned for testing', () => {
    const state = createInitialPetsState()

    expect(state.ownedPetIds).toHaveLength(defaultPetsConfig.pets.length)
    expect(state.loadout).toEqual(createEmptyPetLoadout())
    expect(state.activeBuffAbilityKeys).toEqual([])
    expect(state.activeCollectTasksByPetId).toEqual({})
    expect(state.pendingCollectLoot).toEqual({})
  })

  it('adds a pet when petUnlocked is dispatched', () => {
    const initial = {
      ownedPetIds: [] as string[],
      loadout: createEmptyPetLoadout(),
      activeBuffAbilityKeys: [],
      activeCollectTasksByPetId: {},
      pendingCollectLoot: {},
    }
    const next = petsReducer(initial, petUnlocked({ petId: 'ember-kit' }))

    expect(next.ownedPetIds).toEqual(['ember-kit'])
  })

  it('toggles a buff when the pet is in the loadout', () => {
    const initial = {
      ...createInitialPetsState(),
      loadout: ['ember-kit', null, null] as PetLoadout,
    }
    const activated = petsReducer(
      initial,
      petBuffAbilityToggled({ petId: 'ember-kit', abilityId: 'ember-surge' }),
    )

    expect(activated.activeBuffAbilityKeys).toEqual([
      formatActivePetBuffAbilityKey('ember-kit', 'ember-surge'),
    ])
  })

  it('keeps other pets buffs when gather starts on a different pet', () => {
    const initial = {
      ...createInitialPetsState(),
      loadout: ['ember-kit', 'moss-gatherer', null] as PetLoadout,
      activeBuffAbilityKeys: [formatActivePetBuffAbilityKey('ember-kit', 'ember-surge')],
    }

    const gather = petsReducer(
      initial,
      petCollectAbilityToggled({
        petId: 'moss-gatherer',
        abilityId: 'herb-scout',
        nowMs: 2_000_000,
      }),
    )

    expect(gather.activeCollectTasksByPetId['moss-gatherer']?.abilityId).toBe('herb-scout')
    expect(gather.activeBuffAbilityKeys).toEqual([
      formatActivePetBuffAbilityKey('ember-kit', 'ember-surge'),
    ])
  })

  it('stops gather when a buff is activated on the same pet', () => {
    const initial = {
      ...createInitialPetsState(),
      loadout: ['ember-kit', null, null] as PetLoadout,
      activeCollectTasksByPetId: {
        'ember-kit': {
          petId: 'ember-kit',
          abilityId: 'ember-surge',
          taskStartedAtMs: 1,
          cycleStartedAtMs: 1,
        },
      },
    }

    const next = petsReducer(
      initial,
      petBuffAbilityToggled({ petId: 'ember-kit', abilityId: 'ember-surge' }),
    )

    expect(next.activeCollectTasksByPetId['ember-kit']).toBeUndefined()
    expect(next.activeBuffAbilityKeys).toEqual([
      formatActivePetBuffAbilityKey('ember-kit', 'ember-surge'),
    ])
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
      activeBuffAbilityKeys: [],
      activeCollectTasksByPetId: {},
      pendingCollectLoot: {},
    },
  }

  it('selectPetLoadout returns stored slots', () => {
    expect(selectPetLoadout(state)).toEqual(['ember-kit', null, 'iron-beetle'])
  })

  it('selectOwnedPets resolves config pets in unlock order', () => {
    expect(selectOwnedPets(state).map((pet) => pet.id)).toEqual(['ember-kit', 'iron-beetle'])
  })
})