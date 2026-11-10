import { describe, expect, it } from 'vitest'
import { secondaryAttributeGrowth } from '@/lib/character/secondaryAttributeGrowth'

describe('secondaryAttributeGrowth', () => {
  it('is the per-level gain for non-primary stats', () => {
    expect(secondaryAttributeGrowth).toBe(2)
  })
})
