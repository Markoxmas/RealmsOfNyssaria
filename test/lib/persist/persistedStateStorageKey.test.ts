import { describe, expect, it } from 'vitest'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'

describe('persistedStateStorageKey', () => {
  it('is the localStorage key for persisted Redux slices', () => {
    expect(persistedStateStorageKey).toBe('nyssaria:persisted-state:v1')
  })
})
