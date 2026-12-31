import { describe, expect, it } from 'vitest'
import { parseCharacterStatBonusList } from '@/lib/items/parseCharacterStatBonusList'

describe('parseCharacterStatBonusList', () => {
  it('parses an array of single-stat objects', () => {
    expect(
      parseCharacterStatBonusList([{ def: 3 }, { precision: 40 }]),
    ).toEqual([
      { stat: 'def', value: 3 },
      { stat: 'precision', value: 40 },
    ])
  })

  it('returns null when an entry has multiple stats', () => {
    expect(parseCharacterStatBonusList([{ atk: 1, def: 1 }])).toBeNull()
  })
})