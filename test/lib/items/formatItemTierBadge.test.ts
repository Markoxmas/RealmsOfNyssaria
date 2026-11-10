import { describe, expect, it } from 'vitest'
import { formatItemTierBadge } from '@/lib/items/formatItemTierBadge'

describe('formatItemTierBadge', () => {
  it('returns null for tier zero or below', () => {
    expect(formatItemTierBadge(0)).toBeNull()
    expect(formatItemTierBadge(-1)).toBeNull()
  })

  it('formats positive tiers as T badges', () => {
    expect(formatItemTierBadge(1)).toBe('T1')
    expect(formatItemTierBadge(3)).toBe('T3')
  })
})
