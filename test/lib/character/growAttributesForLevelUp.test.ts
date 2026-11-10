import { describe, expect, it } from 'vitest'
import { growAttributesForLevelUp } from '@/lib/character/growAttributesForLevelUp'
import { primaryAttributeGrowth } from '@/lib/character/primaryAttributeGrowth'
import { secondaryAttributeGrowth } from '@/lib/character/secondaryAttributeGrowth'

describe('growAttributesForLevelUp', () => {
  it('applies primary growth to STR for warrior', () => {
    const next = growAttributesForLevelUp(
      { str: 10, sta: 10, int: 10, dex: 10 },
      'warrior',
    )

    expect(next).toEqual({
      str: 10 + primaryAttributeGrowth,
      sta: 10 + secondaryAttributeGrowth,
      int: 10 + secondaryAttributeGrowth,
      dex: 10 + secondaryAttributeGrowth,
    })
  })
})
