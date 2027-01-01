import { describe, expect, it } from 'vitest'
import { defaultCurrenciesById } from '@/config/default/loaders/currency'
import { defaultItemsById } from '@/config/default/loaders/items'
import { parseChestsConfig } from '@/lib/chests/parseChestsConfig'

const parseOptions = {
  itemsById: defaultItemsById,
  currenciesById: defaultCurrenciesById,
}

describe('parseChestsConfig', () => {
  it('parses roll groups with item and gold outcomes', () => {
    const yaml = `
chests:
  - itemId: palm-beach-loot-chest
    rolls:
      - - id: gold
          dropRate: 0.4
          amount: 10
        - id: ring
          dropRate: 0.6
          amount: 1
`

    const config = parseChestsConfig(yaml, parseOptions)
    expect(config.chests).toHaveLength(1)
    expect(config.chests[0]?.rolls).toHaveLength(1)
    expect(config.chests[0]?.rolls[0]).toEqual([
      { kind: 'gold', dropRate: 0.4, amount: 10 },
      { kind: 'item', itemId: 'ring', dropRate: 0.6, amount: 1 },
    ])
  })

  it('rejects unknown loot ids', () => {
    const yaml = `
chests:
  - itemId: palm-beach-loot-chest
    rolls:
      - - id: not-real
          dropRate: 1
          amount: 1
`

    expect(() => parseChestsConfig(yaml, parseOptions)).toThrow(/not a known item/)
  })

  it('rejects loot tables for non-chest items', () => {
    const yaml = `
chests:
  - itemId: ring
    rolls:
      - - id: gold
          dropRate: 1
          amount: 1
`

    expect(() => parseChestsConfig(yaml, parseOptions)).toThrow(/type chest/)
  })
})