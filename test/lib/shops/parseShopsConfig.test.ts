import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { parseShopsConfig } from '@/lib/shops/parseShopsConfig'

const validYaml = `
shops:
  - id: palm-forest-trader
    merchantName: Sela of the Palms
    image: monkey-merchant-512
    slotGrid: [1, 2]
    refresh: daily
    slots:
      - - [palm-log, 0.7, 2, 5]
        - [super-palm-log, 0.3, 8, 3]
      - - [sand-ore, 1, 3, 5]
`

describe('parseShopsConfig', () => {
  it('parses a valid daily shop with probability tables, gold costs, and amounts', () => {
    const config = parseShopsConfig(validYaml)

    expect(config.shops).toHaveLength(1)
    expect(config.shops[0]?.merchantName).toBe('Sela of the Palms')
    expect(config.shops[0]?.image).toBe('monkey-merchant-512')
    expect(config.shops[0]?.slotGrid).toEqual([1, 2])
    expect(config.shops[0]?.slots[0]).toEqual([
      { itemId: 'palm-log', probability: 0.7, goldCost: 2, amount: 5 },
      { itemId: 'super-palm-log', probability: 0.3, goldCost: 8, amount: 3 },
    ])
  })

  it('parses a weekly shop when refreshWeekday is set', () => {
    const yaml = `
shops:
  - id: weekly-trader
    merchantName: Weekly
    image: test-merchant
    slotGrid: [1, 1]
    refresh: weekly
    refreshWeekday: monday
    slots:
      - - [palm-log, 1, 2, 1]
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
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 0.4, 2, 1]
        - [sand-ore, 0.4, 3, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when a slot offer omits amount', () => {
    const yaml = `
shops:
  - id: missing-amount
    merchantName: Bad
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 1, 2]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when gold cost is not a non-negative integer', () => {
    const yaml = `
shops:
  - id: bad-gold
    merchantName: Bad
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 1, 1.5, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when amount is not a positive integer', () => {
    const yaml = `
shops:
  - id: bad-amount
    merchantName: Bad
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 1, 2, 0]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when slot count does not match the grid', () => {
    const yaml = `
shops:
  - id: bad-grid
    merchantName: Bad
    image: test-merchant
    slotGrid: [2, 3]
    refresh: daily
    slots:
      - - [palm-log, 1, 2, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when weekly refresh omits refreshWeekday', () => {
    const yaml = `
shops:
  - id: weekly-trader
    merchantName: Weekly
    image: test-merchant
    slotGrid: [1, 1]
    refresh: weekly
    slots:
      - - [palm-log, 1, 2, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config entry at index 0 is invalid.')
  })

  it('throws when a slot references an unknown item id', () => {
    expect(() =>
      parseShopsConfig(validYaml, { knownItemIds: new Set(['palm-log']) }),
    ).toThrow('unknown item id "super-palm-log"')
  })

  it('throws when an unstackable item offer uses amount other than 1', () => {
    const yaml = `
shops:
  - id: stacked-helmet
    merchantName: Bad
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [helmet, 1, 25, 2]
`
    expect(() => parseShopsConfig(yaml, { itemsById: defaultItemsById })).toThrow(
      'unstackable and must use amount 1',
    )
  })

  it('throws when shop ids are duplicated', () => {
    const yaml = `
shops:
  - id: palm-forest-trader
    merchantName: One
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [palm-log, 1, 2, 1]
  - id: palm-forest-trader
    merchantName: Two
    image: test-merchant
    slotGrid: [1, 1]
    refresh: daily
    slots:
      - - [sand-ore, 1, 3, 1]
`
    expect(() => parseShopsConfig(yaml)).toThrow('Shops config shop ids must be unique.')
  })
})
