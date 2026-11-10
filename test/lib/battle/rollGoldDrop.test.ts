import { describe, expect, it } from 'vitest'
import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'

describe('rollGoldDrop', () => {
  it('returns lowGold when random is zero', () => {
    expect(rollGoldDrop({ lowGold: 1, highGold: 3, random: 0 })).toBe(1)
  })

  it('returns highGold when random approaches one', () => {
    expect(rollGoldDrop({ lowGold: 1, highGold: 3, random: 0.999 })).toBe(3)
  })

  it('handles swapped low and high gold bounds', () => {
    expect(rollGoldDrop({ lowGold: 10, highGold: 5, random: 0 })).toBe(5)
  })
})
