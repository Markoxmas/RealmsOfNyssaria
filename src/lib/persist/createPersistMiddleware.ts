import type { Middleware } from '@reduxjs/toolkit'
import type { RootState } from '@/app/rootReducer'
import { buildPersistedStateSnapshot } from '@/lib/persist/buildPersistedStateSnapshot'
import { savePersistedState } from '@/lib/persist/savePersistedState'

export function createPersistMiddleware(): Middleware {
  return (storeApi) => (next) => (action) => {
    const result = next(action)
    const state = storeApi.getState() as RootState

    savePersistedState(buildPersistedStateSnapshot(state))

    return result
  }
}
