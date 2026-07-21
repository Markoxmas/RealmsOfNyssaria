import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import type { PersistedState } from '@/types/persist/persistedState'

export function savePersistedState(state: PersistedState): void {
  try {
    window.localStorage.setItem(persistedStateStorageKey, JSON.stringify(state))
  } catch {
    // Quota or private-mode failures should not break gameplay.
  }
}
