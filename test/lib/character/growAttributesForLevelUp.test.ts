import { describe, expect, it } from 'vitest'
import { getGameClass } from '@/lib/character/getGameClass'
import { growAttributesForLevelUp } from '@/lib/character/growAttributesForLevelUp'

describe('growAttributesForLevelUp', () => {
  it('applies primary growth to STR for warrior', () => {
    const gameClass = getGameClass('warrior')
    const { primaryAttributeGrowth, secondaryAttributeGrowth } = gameClass.levelUp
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