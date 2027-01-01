import { describe, expect, it } from 'vitest'
import { chestLootGrantsToDisplay } from '@/lib/chests/chestLootGrantsToDisplay'

describe('chestLootGrantsToDisplay', () => {
  it('merges gold and stacks duplicate item grants', () => {
    const entries = chestLootGrantsToDisplay([
      { kind: 'gold', amount: 10 },
      { kind: 'gold', amount: 5 },
      { kind: 'item', itemId: 'ring', amount: 1 },
      { kind: 'item', itemId: 'ring', amount: 1 },
    ])

    expect(entries.find((entry) => entry.key === 'gold')?.amount).toBe(15)
    expect(entries.find((entry) => entry.key === 'ring')?.amount).toBe(2)
  })
})