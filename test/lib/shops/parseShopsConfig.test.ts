import { describe, expect, it } from 'vitest'
import { parseShopsConfig } from '@/lib/shops/parseShopsConfig'

const validYaml = `
shops:
  - id: palm-forest-trader
    merchantName: Sela of the Palms
    slotGrid: [1, 2]
    refresh: daily
    slots:
      - - [palm-log, 0.7]
        - [super-palm-log, 0.3]
      - - [sand-ore, 1]
`

describe('parseShopsConfig', () => {
  it('parses a valid daily shop with probability tables', () => {
    const config = parseShopsConfig(validYaml)

    expect(config.shops).toHaveLength(1)
    expect(config.shops[0]?.merchantName).toBe('Sela of the Palms')
    expect(config.shops[0]?.slotGrid).toEqual([1, 2])
    expect(config.shops[0]?.slots[0]).toEqual([
      { itemId: 'palm-log', probability: 0.7 },
      { itemId: 'super-palm-log', probability: 0.3 },
    ])
  })

  it('parses a weekly shop when refreshWeekday is set', () => {
    const yaml = `
shops:
  - id: weekly-trader
    merchantName: Weekly
    slotGrid: [1, 1]
    refresh: weekly
    refreshWeekday: monday
    slots:
      - - [palm-log, 1]
`
    const config = parseShopsConfig(yaml)
    expect(config.shops[0]?.refreshWeekday).toBe('monday')
  })

  it('throws when shops is not an array', () => {
    expect(() => parseShopsConfig('shops: nope')).toThrow(
      'Shops config "shops" must be an array.',
    )
  })

  it('throws when slot probabilities do not sum to 1', () => {
    const yaml = `
shops:
  - id: bad-odds
    merchantName: Bad
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 0.4]
        - [sand-ore, 0.4]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when slot count does not match the grid', () => {
    const yaml = `
shops:
  - id: bad-grid
    merchantName: Bad
    slotGrid: [2, 3]
    refresh: daily
    slots:
      - - [palm-log, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when weekly refresh omits refreshWeekday', () => {
    const yaml = `
shops:
  - id: weekly-trader
    merchantName: Weekly
    slotGrid: [1, 1]
    refresh: weekly
    slots:
      - - [palm-log, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when a slot references an unknown item id', () => {
    expect(() =>
      parseShopsConfig(validYaml, { knownItemIds: new Set(['palm-log']) }),
    ).toThrow('unknown item id "super-palm-log"')
  })

  it('throws when shop ids are duplicated', () => {
    const yaml = `
shops:
  - id: palm-forest-trader
    merchantName: One
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 1]
  - id: palm-forest-trader
    merchantName: Two
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [sand-ore, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config shop ids must be unique.')
  })
})
