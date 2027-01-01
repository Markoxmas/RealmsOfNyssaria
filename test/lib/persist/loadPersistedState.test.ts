import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { loadPersistedState } from '@/lib/persist/loadPersistedState'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { mockWindowLocalStorage } from '../../helpers/mockLocalStorage'
import {
  minimalPersistedState,
  minimalPersistedStateWithBattleTask,
} from '../../helpers/minimalPersistedState'

describe('loadPersistedState', () => {
  let storage: Map<string, string>

  beforeEach(() => {
    ;({ storage } = mockWindowLocalStorage())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns undefined when nothing is stored', () => {
    expect(loadPersistedState()).toBeUndefined()
  })

  it('returns parsed state when storage contains valid JSON', () => {
    const state = minimalPersistedStateWithBattleTask()
    storage.set(persistedStateStorageKey, JSON.stringify(state))

    expect(loadPersistedState()).toEqual(state)
  })

  it('defaults bosses when older saves omit bosses', () => {
    const { bosses: _bosses, ...legacy } = minimalPersistedStateWithBattleTask()
    storage.set(persistedStateStorageKey, JSON.stringify(legacy))

    expect(loadPersistedState()).toEqual({
      ...legacy,
      bosses: { lastCreditedIntervalIndexById: {} },
    })
  })

  it('defaults shops when older saves omit shops', () => {
    const { shops: _shops, ...legacy } = minimalPersistedStateWithBattleTask()
    storage.set(persistedStateStorageKey, JSON.stringify(legacy))

    expect(loadPersistedState()).toEqual({
      ...legacy,
      shops: { byInstanceId: {} },
    })
  })

  it('defaults skills when older saves omit skills', () => {
    const { skills: _skills, ...legacy } = minimalPersistedStateWithBattleTask()
    storage.set(persistedStateStorageKey, JSON.stringify(legacy))

    expect(loadPersistedState()?.skills.loadout).toEqual([null, null, null, null, null])
    expect(loadPersistedState()?.skills.consumableLoadout).toEqual([
      'food-hearty-meal',
      'mana-flask',
      null,
    ])
    expect(loadPersistedState()?.skills.skillTreeRanks).toEqual({})
  })

  it('sanitizes a persisted loadout on load', () => {
    const state = minimalPersistedState({
      skills: {
        loadout: ['arcane-bolt', 'arcane-bolt', 'missing-skill', null, 'ignite'],
        consumableLoadout: createDefaultConsumableLoadout(),
        skillTreeRanks: {
          'warrior-arcane-bolt': 1,
          'warrior-ignite': 1,
        },
      },
    })
    storage.set(persistedStateStorageKey, JSON.stringify(state))

    expect(loadPersistedState()?.skills.loadout).toEqual([
      'arcane-bolt',
      null,
      null,
      null,
      'ignite',
    ])
  })

  it('drops persisted loadout skills that are not learned in the skill tree', () => {
    const state = minimalPersistedState({
      skills: {
        loadout: ['arcane-bolt', null, null, null, null],
        consumableLoadout: createDefaultConsumableLoadout(),
        skillTreeRanks: {},
      },
    })
    storage.set(persistedStateStorageKey, JSON.stringify(state))

    expect(loadPersistedState()?.skills.loadout).toEqual([null, null, null, null, null])
  })

  it('returns undefined for invalid JSON', () => {
    storage.set(persistedStateStorageKey, '{not-json')

    expect(loadPersistedState()).toBeUndefined()
  })

  it('returns undefined when JSON fails isPersistedState', () => {
    storage.set(persistedStateStorageKey, JSON.stringify({ map: { row: 'bad', col: 0 } }))

    expect(loadPersistedState()).toBeUndefined()
  })

  it('returns undefined when JSON.parse throws', () => {
    storage.set(persistedStateStorageKey, '{"map":')

    expect(loadPersistedState()).toBeUndefined()
  })

  it('returns undefined for an empty object that is not persisted shape', () => {
    storage.set(persistedStateStorageKey, JSON.stringify({}))

    expect(loadPersistedState()).toBeUndefined()
  })

  it('round-trips minimal empty persisted state', () => {
    const state = minimalPersistedState()
    storage.set(persistedStateStorageKey, JSON.stringify(state))

    expect(loadPersistedState()).toEqual(state)
  })

  it('sanitizes character and inventory when present', () => {
    const character = createInitialCharacter()
    character.level = 9
    character.exp = 50

    storage.set(
      persistedStateStorageKey,
      JSON.stringify({
        ...minimalPersistedState(),
        character: { character },
        inventory: { gold: 12_345, slots: [testInventorySlot('palm-log', 8)] },
      }),
    )

    const loaded = loadPersistedState()
    expect(loaded?.character?.character.level).toBe(9)
    expect(loaded?.inventory?.gold).toBe(12_345)
    expect(loaded?.inventory?.slots[0]?.item.id).toBe('palm-log')
  })
})
