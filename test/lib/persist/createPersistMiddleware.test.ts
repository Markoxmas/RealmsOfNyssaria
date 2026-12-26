import { configureStore } from '@reduxjs/toolkit'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPersistMiddleware } from '@/lib/persist/createPersistMiddleware'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { mockWindowLocalStorage } from '../../helpers/mockLocalStorage'
import { minimalPersistedState } from '../../helpers/minimalPersistedState'

type TestRootState = {
  map: { row: number; col: number }
  tasks: { items: unknown[] }
  quests: { byId: Record<string, unknown> }
  bosses: { availableAtById: Record<string, number> }
  shops: { byInstanceId: Record<string, unknown> }
  skills: { loadout: (string | null)[] }
  character: { name: string }
}

describe('createPersistMiddleware', () => {
  let storage: Map<string, string>

  beforeEach(() => {
    ;({ storage } = mockWindowLocalStorage())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('saves map, tasks, quests, bosses, shops, and skills after each action', () => {
    const preloaded: TestRootState = {
      map: { row: 2, col: 3 },
      tasks: { items: [] },
      quests: { byId: { 'pirate-trouble': { status: 'ongoing', killsByTargetId: {} } } },
      bosses: { availableAtById: { dragon: 99_000 } },
      shops: { byInstanceId: {} },
      skills: { loadout: ['arcane-bolt', null, null, null, null] },
      character: { name: 'Nyssario' },
    }

    const store = configureStore({
      reducer: {
        map: (state = preloaded.map) => state,
        tasks: (state = preloaded.tasks) => state,
        quests: (state = preloaded.quests) => state,
        bosses: (state = preloaded.bosses) => state,
        shops: (state = preloaded.shops) => state,
        skills: (state = preloaded.skills) => state,
        character: (state = preloaded.character) => state,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(createPersistMiddleware()),
    })

    store.dispatch({ type: 'test/touch' })

    const raw = storage.get(persistedStateStorageKey)
    expect(raw).toBeDefined()

    const saved = JSON.parse(raw!) as ReturnType<typeof minimalPersistedState>
    expect(saved).toEqual({
      map: preloaded.map,
      tasks: preloaded.tasks,
      quests: preloaded.quests,
      bosses: preloaded.bosses,
      shops: preloaded.shops,
      skills: preloaded.skills,
    })
    expect(saved).not.toHaveProperty('character')
  })
})
