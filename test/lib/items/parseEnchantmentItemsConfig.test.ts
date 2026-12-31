import { describe, expect, it } from 'vitest'
import { parseEnchantmentItemsConfig } from '@/lib/items/parseEnchantmentItemsConfig'

describe('parseEnchantmentItemsConfig', () => {
  it('parses equipment subtypes and stat list', () => {
    const yaml = `
items:
  - id: fiery
    name: Fiery
    icon: sword
    equipment:
      - mainHand
    stats:
      - atk: 10
      - ferocity: 75
`

    const items = parseEnchantmentItemsConfig(yaml)

    expect(items[0]).toEqual({
      id: 'fiery',
      name: 'Fiery',
      icon: 'sword',
      type: 'enchantment',
      equipment: ['mainHand'],
      bonuses: [
        { stat: 'atk', value: 10 },
        { stat: 'ferocity', value: 75 },
      ],
    })
  })

  it('throws when stats duplicates the same stat', () => {
    const yaml = `
items:
  - id: bad
    name: Bad
    icon: sword
    equipment:
      - ring
    stats:
      - atk: 1
      - atk: 2
`

    expect(() => parseEnchantmentItemsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })
})