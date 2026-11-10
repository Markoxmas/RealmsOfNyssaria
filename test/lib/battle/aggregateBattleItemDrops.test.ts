import { describe, expect, it } from 'vitest'
import { aggregateBattleItemDrops } from '@/lib/battle/aggregateBattleItemDrops'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

describe('aggregateBattleItemDrops', () => {
  it('sums item amounts across kill entries', () => {
    const kills: BattleKillDrops[] = [
      { gold: 1, items: [{ itemId: 'palm-log', amount: 2 }] },
      { gold: 2, items: [{ itemId: 'palm-log', amount: 3 }, { itemId: 'helmet', amount: 1 }] },
    ]

    expect(aggregateBattleItemDrops(kills)).toEqual([
      { itemId: 'palm-log', amount: 5 },
      { itemId: 'helmet', amount: 1 },
    ])
  })

  it('returns an empty list when kills have no items', () => {
    expect(aggregateBattleItemDrops([{ gold: 0, items: [] }])).toEqual([])
  })
})
