import { describe, expect, it } from 'vitest'
import { createEmptyAttributeBonuses } from '@/lib/character/createEmptyAttributeBonuses'

describe('createEmptyAttributeBonuses', () => {
  it('returns zero for all attribute bonus fields', () => {
    expect(createEmptyAttributeBonuses()).toEqual({
      str: 0,
      sta: 0,
      int: 0,
      dex: 0,
    })
  })
})
