import { describe, expect, it } from 'vitest'
import { store } from '@/app/store'
import { buildPersistedStateSnapshot } from '@/lib/persist/buildPersistedStateSnapshot'
import { persistedSchemaVersion } from '@/types/persist/persistedState'

describe('buildPersistedStateSnapshot', () => {
  it('includes character, inventory, and professions', () => {
    const snapshot = buildPersistedStateSnapshot(store.getState())

    expect(snapshot.schemaVersion).toBe(persistedSchemaVersion)
    expect(snapshot.character?.character.name).toBeTruthy()
    expect(snapshot.inventory?.slots.length).toBeGreaterThan(0)
    expect(Object.keys(snapshot.professions?.progressById ?? {}).length).toBeGreaterThan(0)
    expect(snapshot.settings).toBeDefined()
  })
})