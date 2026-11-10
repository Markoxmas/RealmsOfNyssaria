import { describe, expect, it } from 'vitest'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'

const validYaml = `
items:
  - id: test-helm
    name: Test Helm
    subtype: head
    rarity: common
    tier: 0
    icon: helmet
    str: 2
`

describe('parseEquipmentItemsConfig', () => {
  it('parses valid equipment items', () => {
    const items = parseEquipmentItemsConfig(validYaml)

    expect(items).toHaveLength(1)
    expect(items[0]?.type).toBe('equipment')
    expect(items[0]?.str).toBe(2)
  })

  it('throws when an entry is invalid', () => {
    const yaml = `
items:
  - id: bad
    name: Bad
    subtype: not-a-slot
    rarity: common
    tier: 0
    icon: x
`

    expect(() => parseEquipmentItemsConfig(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when equipment item ids duplicate', () => {
    const yaml = `
items:
  - id: dup
    name: One
    subtype: head
    rarity: common
    tier: 0
    icon: a
  - id: dup
    name: Two
    subtype: head
    rarity: common
    tier: 0
    icon: b
`

    expect(() => parseEquipmentItemsConfig(yaml)).toThrow('Equipment item ids must be unique.')
  })
})
