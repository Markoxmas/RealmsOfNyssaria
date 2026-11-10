import { describe, expect, it } from 'vitest'
import { expandLootItemsForDisplay } from '@/lib/items/expandLootItemsForDisplay'

describe('expandLootItemsForDisplay', () => {
  it('expands unstackable drops into one row per unit', () => {
    const entries = expandLootItemsForDisplay([{ itemId: 'helmet', amount: 2 }])

    expect(entries).toHaveLength(2)
    expect(entries[0]?.amount).toBe(1)
    expect(entries[0]?.name).toBe('Helmet')
  })

  it('keeps stackable drops aggregated', () => {
    const entries = expandLootItemsForDisplay([{ itemId: 'palm-log', amount: 5 }])

    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({ itemId: 'palm-log', amount: 5 })
  })

  it('skips zero or negative amounts', () => {
    expect(expandLootItemsForDisplay([{ itemId: 'palm-log', amount: 0 }])).toEqual([])
  })
})
