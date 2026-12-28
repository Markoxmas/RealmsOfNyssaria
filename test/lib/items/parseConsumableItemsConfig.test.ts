import { describe, expect, it } from 'vitest'
import { parseConsumableItemsConfig } from '@/lib/items/parseConsumableItemsConfig'

const validYaml = `
items:
  - id: food-ration
    name: Ration
    icon: consumableFoodSmall
    type: consumable
    resourceId: hp
    restoreAmount: 50
    cooldown: 3000
`

describe('parseConsumableItemsConfig', () => {
  it('parses valid consumable items', () => {
    const items = parseConsumableItemsConfig(validYaml)

    expect(items[0]).toEqual({
      id: 'food-ration',
      name: 'Ration',
      icon: 'consumableFoodSmall',
      type: 'consumable',
      resourceId: 'hp',
      restoreAmount: 50,
      cooldown: 3000,
    })
  })

  it('throws when items is not an array', () => {
    expect(() => parseConsumableItemsConfig('items: {}')).toThrow(
      'Consumable items config "items" must be an array.',
    )
  })

  it('throws when resourceId is invalid', () => {
    const yaml = `
items:
  - id: bad
    name: Bad
    icon: x
    type: consumable
    resourceId: mana
    restoreAmount: 10
`

    expect(() => parseConsumableItemsConfig(yaml)).toThrow(
      'Consumable items config entry at index 0 is invalid.',
    )
  })

  it('throws when consumable item ids duplicate', () => {
    const yaml = `
items:
  - id: dup
    name: One
    icon: a
    type: consumable
    resourceId: hp
    restoreAmount: 1
    cooldown: 3000
  - id: dup
    name: Two
    icon: b
    type: consumable
    resourceId: hp
    restoreAmount: 2
    cooldown: 3000
`

    expect(() => parseConsumableItemsConfig(yaml)).toThrow('Consumable item ids must be unique.')
  })
})