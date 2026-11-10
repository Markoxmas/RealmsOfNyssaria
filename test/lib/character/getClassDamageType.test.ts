import { describe, expect, it } from 'vitest'
import { getClassDamageType } from '@/lib/character/getClassDamageType'

describe('getClassDamageType', () => {
  it('returns physical for warrior', () => {
    expect(getClassDamageType('warrior')).toBe('physical')
  })

  it('returns magical for mage', () => {
    expect(getClassDamageType('mage')).toBe('magical')
  })

  it('returns ranged for ranger', () => {
    expect(getClassDamageType('ranger')).toBe('ranged')
  })
})
