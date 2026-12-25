import { isPersistedState } from '@/lib/persist/isPersistedState'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import type { PersistedState } from '@/types/persist/persistedState'

export function loadPersistedState(): PersistedState | undefined {
  try {
    const raw = window.localStorage.getItem(persistedStateStorageKey)
    if (raw === null) {
      return undefined
    }

    const parsed: unknown = JSON.parse(raw)
    if (!isPersistedState(parsed)) {
      return undefined
    }

    const state = parsed as PersistedState & {
      bosses?: PersistedState['bosses']
      shops?: PersistedState['shops']
    }

    return {
      map: state.map,
      tasks: state.tasks,
      quests: state.quests,
      bosses: state.bosses ?? { availableAtById: {} },
      shops: state.shops ?? { byInstanceId: {} },
    }
  } catch {
    return undefined
  }
}
