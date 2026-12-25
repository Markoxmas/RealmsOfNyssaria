import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { store } from '@/app/store'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { questAccepted } from '@/features/quests/questAccepted'
import { partEntered } from '@/features/map/mapSlice'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { mockWindowLocalStorage } from '../helpers/mockLocalStorage'
import { minimalPersistedState } from '../helpers/minimalPersistedState'

describe('store', () => {
  it('exposes all root slice keys', () => {
    const state = store.getState()

    expect(Object.keys(state).sort()).toEqual(
      [
        'app',
        'bosses',
        'character',
        'inventory',
        'map',
        'mapBuilder',
        'professions',
        'quests',
        'shops',
        'skills',
        'tasks',
        'upgrade',
      ].sort(),
    )
  })

  it('wires reducers so dispatched actions update state', () => {
    store.dispatch(partEntered({ row: 2, col: 3 }))
    store.dispatch(questAccepted({ questId: 'pirate-trouble' }))
    store.dispatch(inventoryItemsAdded({ itemId: 'palm-log', amount: 4 }))

    const state = store.getState()
    expect(state.map).toEqual({ row: 2, col: 3 })
    expect(state.quests.byId['pirate-trouble']?.status).toBe('ongoing')
    expect(state.inventory.slots.some((slot) => slot?.item.id === 'palm-log')).toBe(true)
  })
})

describe('store when persistEnabled is true', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.doUnmock('@/app/persistEnabled')
    vi.resetModules()
  })

  it('hydrates map, tasks, quests, and bosses from localStorage on creation', async () => {
    vi.doMock('@/app/persistEnabled', () => ({ persistEnabled: true }))
    const { storage } = mockWindowLocalStorage()
    const persisted = {
      ...minimalPersistedState(),
      map: { row: 4, col: 7 },
      quests: {
        byId: {
          'pirate-trouble': { status: 'ongoing' as const, killsByTargetId: { pirate: 1 } },
        },
      },
    }
    storage.set(persistedStateStorageKey, JSON.stringify(persisted))

    const { store: persistedStore } = await import('@/app/store')

    expect(persistedStore.getState().map).toEqual({ row: 4, col: 7 })
    expect(persistedStore.getState().quests.byId['pirate-trouble']?.killsByTargetId.pirate).toBe(1)
    expect(persistedStore.getState().character.character.name).toBeTruthy()
  })
})
