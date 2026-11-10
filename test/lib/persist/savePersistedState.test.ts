import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { savePersistedState } from '@/lib/persist/savePersistedState'
import { mockWindowLocalStorage } from '../../helpers/mockLocalStorage'
import { minimalPersistedStateWithBattleTask } from '../../helpers/minimalPersistedState'

describe('savePersistedState', () => {
  let storage: Map<string, string>

  beforeEach(() => {
    ;({ storage } = mockWindowLocalStorage())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('writes JSON to localStorage under the persisted state key', () => {
    const state = minimalPersistedStateWithBattleTask()

    savePersistedState(state)

    const raw = storage.get(persistedStateStorageKey)
    expect(raw).toBeDefined()
    expect(JSON.parse(raw!)).toEqual(state)
  })

  it('swallows localStorage errors without throwing', () => {
    vi.stubGlobal('window', {
      localStorage: {
        setItem: () => {
          throw new Error('quota')
        },
      },
    })

    expect(() => savePersistedState(minimalPersistedStateWithBattleTask())).not.toThrow()
  })
})
