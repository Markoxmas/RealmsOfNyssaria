import { configureStore } from '@reduxjs/toolkit'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPersistMiddleware } from '@/lib/persist/createPersistMiddleware'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { persistedSchemaVersion } from '@/types/persist/persistedState'
import { mockWindowLocalStorage } from '../../helpers/mockLocalStorage'
import { minimalPersistedState } from '../../helpers/minimalPersistedState'

describe('createPersistMiddleware', () => {
  let storage: Map<string, string>

  beforeEach(() => {
    ;({ storage } = mockWindowLocalStorage())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('saves all persisted slices after each action', () => {
    const preloaded = {
      map: { row: 2, col: 3 },
      character: { character: { name: 'Saved Hero', level: 5 } },
      inventory: { gold: 42, slots: [] },
      professions: { progressById: { woodcutting: { level: 2, exp: 10 } } },
      tasks: { items: [], combatProfileFingerprint: 'fp' },
      quests: { byId: { 'pirate-trouble': { status: 'ongoing', killsByTargetId: {} } } },
      bosses: { lastCreditedIntervalIndexById: { dragon: 42 } },
      shops: { byInstanceId: {} },
      skills: {
        loadout: ['arcane-bolt', null, null, null, null],
        consumableLoadout: ['food-ration', null, null],
        skillTreeRanks: {},
      },
      settings: { autoUseHpThresholdPercent: 20, autoUseResourceThresholdPercent: 20 },
    }

    const store = configureStore({
      reducer: {
        map: (state = preloaded.map) => state,
        character: (state = preloaded.character) => state,
        inventory: (state = preloaded.inventory) => state,
        professions: (state = preloaded.professions) => state,
        tasks: (state = preloaded.tasks) => state,
        quests: (state = preloaded.quests) => state,
        bosses: (state = preloaded.bosses) => state,
        shops: (state = preloaded.shops) => state,
        skills: (state = preloaded.skills) => state,
        settings: (state = preloaded.settings) => state,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(createPersistMiddleware()),
    })

    store.dispatch({ type: 'test/touch' })

    const raw = storage.get(persistedStateStorageKey)
    expect(raw).toBeDefined()

    const saved = JSON.parse(raw!) as ReturnType<typeof minimalPersistedState>
    expect(saved.schemaVersion).toBe(persistedSchemaVersion)
    expect(saved.map).toEqual(preloaded.map)
    expect(saved.character).toEqual(preloaded.character)
    expect(saved.inventory).toEqual(preloaded.inventory)
    expect(saved.professions).toEqual(preloaded.professions)
    expect(saved.tasks).toEqual(preloaded.tasks)
    expect(saved.quests).toEqual(preloaded.quests)
    expect(saved.bosses).toEqual(preloaded.bosses)
    expect(saved.shops).toEqual(preloaded.shops)
    expect(saved.skills).toEqual(preloaded.skills)
    expect(saved.settings).toEqual(preloaded.settings)
  })
})