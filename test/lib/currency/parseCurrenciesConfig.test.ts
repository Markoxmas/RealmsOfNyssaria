import { describe, expect, it } from 'vitest'
import { parseCurrenciesConfig } from '@/lib/currency/parseCurrenciesConfig'

const validYaml = `
currencies:
  - id: gold
    name: Gold
    icon: gold
`

describe('parseCurrenciesConfig', () => {
  it('parses a valid currencies yaml document', () => {
    const config = parseCurrenciesConfig(validYaml)

    expect(config.currencies).toHaveLength(1)
    expect(config.currencies[0]).toEqual({
      id: 'gold',
      name: 'Gold',
      icon: 'gold',
    })
  })

  it('throws when currency ids are duplicated', () => {
    const yaml = `
currencies:
  - id: gold
    name: Gold
    icon: gold
  - id: gold
    name: Gold Again
    icon: gold2
`

    expect(() => parseCurrenciesConfig(yaml)).toThrow('currency ids must be unique')
  })

  it('throws when currencies is not a valid array', () => {
    expect(() => parseCurrenciesConfig('currencies: not-array')).toThrow(
      'Currency config "currencies" must be an array of currencies.',
    )
  })
})
