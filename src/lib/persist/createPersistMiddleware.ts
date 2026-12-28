import type { Middleware } from '@reduxjs/toolkit'
import { savePersistedState } from '@/lib/persist/savePersistedState'
import type { PersistedState } from '@/types/persist/persistedState'

type StoreStateWithPersistedSlices = {
  map: PersistedState['map']
  tasks: {
    items: PersistedState['tasks']['items']
    combatProfileFingerprint: string
  }
  quests: PersistedState['quests']
  bosses: PersistedState['bosses']
  shops: PersistedState['shops']
  skills: PersistedState['skills']
  settings: PersistedState['settings']
}

export function createPersistMiddleware(): Middleware {
  return (storeApi) => (next) => (action) => {
    const result = next(action)
    const state = storeApi.getState() as StoreStateWithPersistedSlices

    savePersistedState({
      map: state.map,
      tasks: {
        items: state.tasks.items,
        combatProfileFingerprint: state.tasks.combatProfileFingerprint,
      },
      quests: state.quests,
      bosses: state.bosses,
      shops: state.shops,
      skills: state.skills,
      settings: state.settings,
    })

    return result
  }
}
