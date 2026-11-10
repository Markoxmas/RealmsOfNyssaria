import { describe, expect, it } from 'vitest'
import { isItemTier } from '@/lib/items/isItemTier'

describe('isItemTier', () => {
  it('accepts non-negative integers', () => {
    expect(isItemTier(0)).toBe(true)
    expect(isItemTier(3)).toBe(true)
  })

  it('rejects negative or non-integer values', () => {
    expect(isItemTier(-1)).toBe(false)
    expect(isItemTier(1.5)).toBe(false)
    expect(isItemTier('0')).toBe(false)
  })
})
