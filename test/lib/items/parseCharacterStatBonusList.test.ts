import { describe, expect, it } from 'vitest'
import { parseCharacterStatBonusList } from '@/lib/items/parseCharacterStatBonusList'

describe('parseCharacterStatBonusList', () => {
  it('parses an array of single-stat objects', () => {
    expect(
      parseCharacterStatBonusList([{ def: 3 }, { absorb: -0.02 }]),
    ).toEqual([
      { stat: 'def', value: 3 },
      { stat: 'absorb', value: -0.02 },
    ])
  })

  it('returns null when an entry has multiple stats', () => {
    expect(parseCharacterStatBonusList([{ atk: 1, def: 1 }])).toBeNull()
  })
})