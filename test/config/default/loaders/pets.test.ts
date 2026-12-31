import { describe, expect, it } from 'vitest'
import { defaultPetsById, defaultPetsConfig } from '@/config/default/loaders/pets'

describe('default pets loader', () => {
  it('loads five pets with buff abilities on three companions', () => {
    expect(defaultPetsConfig.pets).toHaveLength(5)
    expect(defaultPetsById['ember-kit']?.abilities[0]?.type).toBe('buff')
    expect(defaultPetsById['moss-gatherer']?.abilities[0]?.type).toBe('collect')
  })
})