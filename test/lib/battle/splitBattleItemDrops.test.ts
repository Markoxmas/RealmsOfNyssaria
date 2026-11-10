import { describe, expect, it } from 'vitest'
import { splitBattleItemDrops } from '@/lib/battle/splitBattleItemDrops'

describe('splitBattleItemDrops', () => {
  it('routes quest items to questItems and gear to deferredItems', () => {
    const result = splitBattleItemDrops([
      { itemId: 'monkey-token', amount: 1 },
      { itemId: 'helmet', amount: 1 },
    ])

    expect(result.questItems).toEqual([{ itemId: 'monkey-token', amount: 1 }])
    expect(result.deferredItems).toEqual([{ itemId: 'helmet', amount: 1 }])
  })
})
