import { describe, expect, it } from 'vitest'
import { rollItemDrop } from '@/lib/battle/rollItemDrop'

describe('rollItemDrop', () => {
  it('succeeds when random is below drop rate', () => {
    expect(rollItemDrop({ dropRate: 1, random: 0.99 })).toBe(true)
  })

  it('fails when random is at or above drop rate', () => {
    expect(rollItemDrop({ dropRate: 0.1, random: 0.1 })).toBe(false)
  })
})
