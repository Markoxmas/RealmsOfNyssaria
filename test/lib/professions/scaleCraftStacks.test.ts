import { describe, expect, it } from 'vitest'
import { scaleCraftStacks } from '@/lib/professions/scaleCraftStacks'

describe('scaleCraftStacks', () => {
  it('multiplies each stack amount by the craft count', () => {
    const scaled = scaleCraftStacks(
      [
        { id: 'sand-ore', amount: 1 },
        { id: 'sand-bar', amount: 1 },
      ],
      3,
    )

    expect(scaled).toEqual([
      { id: 'sand-ore', amount: 3 },
      { id: 'sand-bar', amount: 3 },
    ])
  })
})
