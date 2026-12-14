import { describe, expect, it } from 'vitest'
import { mergeBattleItemDrops } from '@/lib/tasks/mergeBattleItemDrops'

describe('mergeBattleItemDrops', () => {
  it('sums amounts per item id', () => {
    expect(
      mergeBattleItemDrops([
        { itemId: 'palm-log', amount: 2 },
        { itemId: 'palm-log', amount: 3 },
        { itemId: 'iron-ore', amount: 1 },
      ]),
    ).toEqual([
      { itemId: 'palm-log', amount: 5 },
      { itemId: 'iron-ore', amount: 1 },
    ])
  })

  it('skips non-positive amounts', () => {
    expect(
      mergeBattleItemDrops([
        { itemId: 'palm-log', amount: 0 },
        { itemId: 'iron-ore', amount: -1 },
      ]),
    ).toEqual([])
  })
})