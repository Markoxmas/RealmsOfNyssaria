import { describe, expect, it } from 'vitest'
import { getEffectiveAttributes } from '@/lib/character/getEffectiveAttributes'

describe('getEffectiveAttributes', () => {
  it('adds equipment bonuses to base attributes', () => {
    expect(
      getEffectiveAttributes({
        str: 10,
        sta: 10,
        int: 10,
        dex: 10,
        bonuses: { str: 5, sta: 0, int: 2, dex: 0 },
      }),
    ).toEqual({ str: 15, sta: 10, int: 12, dex: 10 })
  })
})
