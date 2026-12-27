import { describe, expect, it } from 'vitest'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'

describe('isGatherProfessionItem', () => {
  it('returns true when profession item has gather fields', () => {
    expect(
      isGatherProfessionItem({
        id: 'palm-log',
        name: 'Palm Log',
        icon: 'palmLog',
        type: 'profession',
        subtype: 'woodcutting',
        duration: 3000,
        exp: 50,
        level: 1,
      }),
    ).toBe(true)
  })

  it('returns false for craft-only profession items or other types', () => {
    expect(
      isGatherProfessionItem({
        id: 'sand-bar',
        name: 'Sand Bar',
        icon: 'sandBar',
        type: 'profession',
        subtype: 'smithing',
      }),
    ).toBe(false)
    expect(
      isGatherProfessionItem({
        id: 'helmet',
        name: 'Helmet',
        icon: 'helmet',
        type: 'equipment',
        subtype: 'head',
        rarity: 'common',
        tier: 0,
        gemSlots: 0,
        gems: [],
        bonuses: [],
      }),
    ).toBe(false)
  })
})
