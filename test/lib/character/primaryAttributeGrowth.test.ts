import { describe, expect, it } from 'vitest'
import { primaryAttributeGrowth } from '@/lib/character/primaryAttributeGrowth'

describe('primaryAttributeGrowth', () => {
  it('is the per-level gain for the class primary stat', () => {
    expect(primaryAttributeGrowth).toBe(3)
  })
})
