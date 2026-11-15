import { describe, expect, it } from 'vitest'
import { parseGemItemsConfig } from '@/lib/items/parseGemItemsConfig'

describe('parseGemItemsConfig', () => {
  it('parses a gem with one inline stat', () => {
    const yaml = `
items:
  - id: ruby
    name: Ruby
    icon: ring
    str: 5
`

    const items = parseGemItemsConfig(yaml)

    expect(items[0]).toEqual({
      id: 'ruby',
      name: 'Ruby',
      icon: 'ring',
      type: 'gem',
      bonus: { stat: 'str', value: 5 },
    })
  })

  it('throws when more than one stat key is set', () => {
    const yaml = `
items:
  - id: bad
    name: Bad
    icon: ring
    str: 1
    atk: 2
`

    expect(() => parseGemItemsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })
})