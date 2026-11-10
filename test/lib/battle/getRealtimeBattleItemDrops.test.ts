import { describe, expect, it } from 'vitest'
import { getRealtimeBattleItemDrops } from '@/lib/battle/getRealtimeBattleItemDrops'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

describe('getRealtimeBattleItemDrops', () => {
  it('returns quest items and the collect goal item from the kill slice', () => {
    const dropsByKill: BattleKillDrops[] = [
      { gold: 1, items: [{ itemId: 'helmet', amount: 1 }] },
      {
        gold: 2,
        items: [
          { itemId: 'monkey-token', amount: 1 },
          { itemId: 'palm-log', amount: 3 },
        ],
      },
    ]

    expect(
      getRealtimeBattleItemDrops({
        dropsByKill,
        fromKillIndex: 0,
        toKillIndex: 2,
        collectItemId: 'palm-log',
      }),
    ).toEqual([
      { itemId: 'monkey-token', amount: 1 },
      { itemId: 'palm-log', amount: 3 },
    ])
  })
})
