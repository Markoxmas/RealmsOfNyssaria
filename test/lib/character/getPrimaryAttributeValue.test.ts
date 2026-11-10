import { describe, expect, it } from 'vitest'
import { getPrimaryAttributeValue } from '@/lib/character/getPrimaryAttributeValue'

describe('getPrimaryAttributeValue', () => {
  it('reads the class primary stat from the attribute map', () => {
    expect(
      getPrimaryAttributeValue('mage', { str: 10, sta: 10, int: 42, dex: 10 }),
    ).toBe(42)
  })
})
