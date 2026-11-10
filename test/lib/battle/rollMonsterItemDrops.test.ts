import { describe, expect, it } from 'vitest'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'

describe('rollMonsterItemDrops', () => {
  it('includes items whose drop rolls succeed', () => {
    let call = 0
    const amounts = rollMonsterItemDrops({
      drops: [
        { id: 'monkey-token', dropRate: 1 },
        { id: 'helmet', dropRate: 0.5 },
      ],
      nextRandom: () => {
        call += 1
        return call === 1 ? 0.1 : 0.6
      },
    })

    expect(amounts).toEqual({ 'monkey-token': 1 })
  })

  it('aggregates duplicate item ids from multiple successful rolls', () => {
    const amounts = rollMonsterItemDrops({
      drops: [
        { id: 'palm-log', dropRate: 1 },
        { id: 'palm-log', dropRate: 1 },
      ],
      nextRandom: () => 0,
    })

    expect(amounts).toEqual({ 'palm-log': 2 })
  })
})
