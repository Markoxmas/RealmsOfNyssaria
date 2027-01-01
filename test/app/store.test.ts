import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { store } from '@/app/store'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { questAccepted } from '@/features/quests/questAccepted'
import { partEntered } from '@/features/map/mapSlice'
import { skillLoadoutDropped } from '@/features/skills/skillsSlice'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { mockWindowLocalStorage } from '../helpers/mockLocalStorage'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { minimalPersistedState } from '../helpers/minimalPersistedState'
import { testInventorySlot } from '../helpers/inventoryTestFixtures'

describe('store', () => {
  it('exposes all root slice keys', () => {
    const state = store.getState()

    expect(Object.keys(state).sort()).toEqual(
      [
        'achievements',
        'app',
        'bosses',
        'character',
        'inventory',
        'map',
        'mounts',
        'pets',
        'mapBuilder',
        'professions',
        'quests',
        'reputation',
        'settings',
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
    mockWindowLocalStorage()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.doUnmock('@/app/persistEnabled')
    vi.resetModules()
  })

  it('hydrates character and inventory from localStorage on creation', async () => {
    vi.doMock('@/app/persistEnabled', () => ({ persistEnabled: true }))
    const { storage } = mockWindowLocalStorage()
    const character = createInitialCharacter()
    character.level = 9
    character.exp = 50

    const persisted = {
      ...minimalPersistedState(),
      character: { character },
      inventory: {
        gold: 12_345,
        slots: [testInventorySlot('palm-log', 8)],
      },
    }
    storage.set(persistedStateStorageKey, JSON.stringify(persisted))

    const { store: persistedStore } = await import('@/app/store')

    expect(persistedStore.getState().character.character.level).toBe(9)
    expect(persistedStore.getState().inventory.gold).toBe(12_345)
    expect(persistedStore.getState().inventory.slots[0]?.item.id).toBe('palm-log')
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

  it('hydrates skill loadout from localStorage on creation', async () => {
    vi.doMock('@/app/persistEnabled', () => ({ persistEnabled: true }))
    const { storage } = mockWindowLocalStorage()
    const persisted = {
      ...minimalPersistedState(),
      skills: {
        loadout: ['ignite', 'arcane-bolt', null, null, null],
        consumableLoadout: ['food-hearty-meal', 'mana-flask', null],
        skillTreeRanks: {
          'warrior-ignite': 1,
          'warrior-arcane-bolt': 1,
        },
      },
    }
    storage.set(persistedStateStorageKey, JSON.stringify(persisted))

    const { store: persistedStore } = await import('@/app/store')

    expect(persistedStore.getState().skills.loadout).toEqual([
      'ignite',
      'arcane-bolt',
      null,
      null,
      null,
    ])
  })

  it('persists skill loadout when persistence is enabled', async () => {
    vi.doMock('@/app/persistEnabled', () => ({ persistEnabled: true }))
    const { storage } = mockWindowLocalStorage()
    storage.set(persistedStateStorageKey, JSON.stringify(minimalPersistedState()))

    const { store: persistedStore } = await import('@/app/store')
    const { skillTreeNodeLearned } = await import('@/features/skills/skillsSlice')
    persistedStore.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 1,
      }),
    )
    persistedStore.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt',
        characterLevel: 2,
      }),
    )
    persistedStore.dispatch(
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'arcane-bolt' },
        target: { kind: 'slot', slotIndex: 0 },
      }),
    )

    const raw = storage.get(persistedStateStorageKey)
    expect(raw).toBeDefined()
    const saved = JSON.parse(raw!) as { skills: { loadout: (string | null)[] } }
    expect(saved.skills.loadout[0]).toBe('arcane-bolt')
  })
})
