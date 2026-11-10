import { describe, expect, it } from 'vitest'
import { formatItemTierLabel } from '@/lib/items/formatItemTierLabel'

describe('formatItemTierLabel', () => {
  it('returns null for tier zero or below', () => {
    expect(formatItemTierLabel(0)).toBeNull()
  })

  it('formats positive tiers with a Tier prefix', () => {
    expect(formatItemTierLabel(2)).toBe('Tier 2')
  })
})
