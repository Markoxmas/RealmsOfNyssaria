import type { Middleware } from '@reduxjs/toolkit'
import { savePersistedState } from '@/lib/persist/savePersistedState'
import type { PersistedState } from '@/types/persist/persistedState'

export function createPersistMiddleware(): Middleware {
  return (storeApi) => (next) => (action) => {
    const result = next(action)
    const state = storeApi.getState() as PersistedState

    savePersistedState({
      map: state.map,
      tasks: state.tasks,
    })

    return result
  }
}
