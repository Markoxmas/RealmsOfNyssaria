import { describe, expect, it } from 'vitest'
import { defaultPetsById, defaultPetsConfig } from '@/config/default/loaders/pets'

describe('default pets loader', () => {
  it('loads five pets with unique ids', () => {
    expect(defaultPetsConfig.pets).toHaveLength(5)
    expect(defaultPetsById['ember-kit']?.ability).toBe('buff')
    expect(defaultPetsById['moss-gatherer']?.ability).toBe('collect')
  })
})