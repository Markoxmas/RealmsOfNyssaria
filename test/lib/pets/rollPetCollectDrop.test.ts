import { describe, expect, it } from 'vitest'
import { rollPetCollectDrop } from '@/lib/pets/rollPetCollectDrop'

describe('rollPetCollectDrop', () => {
  const drops = [
    { itemId: 'palm-log', chance: 70 },
    { itemId: 'sand-ore', chance: 30 },
  ]

  it('returns the first entry when roll is below its weight', () => {
    expect(rollPetCollectDrop(drops, 0)).toBe('palm-log')
    expect(rollPetCollectDrop(drops, 0.69)).toBe('palm-log')
  })

  it('returns later entries when roll exceeds earlier weights', () => {
    expect(rollPetCollectDrop(drops, 0.7)).toBe('sand-ore')
    expect(rollPetCollectDrop(drops, 0.99)).toBe('sand-ore')
  })
})