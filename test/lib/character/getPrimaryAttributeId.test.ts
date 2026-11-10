import { describe, expect, it } from 'vitest'
import { getPrimaryAttributeId } from '@/lib/character/getPrimaryAttributeId'

describe('getPrimaryAttributeId', () => {
  it('maps warrior to STR', () => {
    expect(getPrimaryAttributeId('warrior')).toBe('str')
  })

  it('maps mage to INT', () => {
    expect(getPrimaryAttributeId('mage')).toBe('int')
  })

  it('maps ranger to DEX', () => {
    expect(getPrimaryAttributeId('ranger')).toBe('dex')
  })
})
