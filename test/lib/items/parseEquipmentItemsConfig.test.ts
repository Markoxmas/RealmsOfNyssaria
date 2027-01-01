import { describe, expect, it } from 'vitest'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'

const knownClassIds = new Set(['warrior', 'mage', 'ranger'])

function parseEquipment(yaml: string) {
  return parseEquipmentItemsConfig(yaml, { knownClassIds })
}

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
    const items = parseEquipment(validYaml)

    expect(items).toHaveLength(1)
    expect(items[0]?.type).toBe('equipment')
    expect(items[0]?.str).toBe(2)
    expect(items[0]?.gemSlots).toBe(0)
    expect(items[0]?.gems).toEqual([])
    expect(items[0]?.bonuses).toEqual([])
  })

  it('parses optional stats bonuses on equipment', () => {
    const yaml = `
items:
  - id: test-cloak
    name: Test Cloak
    subtype: cloak
    rarity: common
    tier: 0
    icon: cloak
    gemSlots: 0
    stats:
      - travelSpeed: 10
`
    const items = parseEquipment(yaml)

    expect(items[0]?.bonuses).toEqual([{ stat: 'travelSpeed', value: 10 }])
  })

  it('parses gemSlots and gems when set', () => {
    const yaml = `
items:
  - id: test-chest
    name: Test Chest
    subtype: chest
    rarity: rare
    tier: 1
    icon: chest
    gemSlots: 3
    gems:
      - garnet-of-strength
      - sapphire-of-focus
`

    const items = parseEquipment(yaml)

    expect(items[0]?.gemSlots).toBe(3)
    expect(items[0]?.gems).toEqual(['garnet-of-strength', 'sapphire-of-focus'])
  })

  it('parses an optional fusion cap', () => {
    const yaml = `
items:
  - id: fuse-weapon
    name: Fuse Weapon
    subtype: mainHand
    rarity: unique
    tier: 1
    icon: sword
    fusion: 4
`

    const items = parseEquipment(yaml)

    expect(items[0]?.fusion).toBe(4)
  })

  it('parses an optional enchantment id', () => {
    const yaml = `
items:
  - id: enchanted-sword
    name: Enchanted Sword
    subtype: mainHand
    rarity: epic
    tier: 2
    icon: sword
    gemSlots: 0
    enchantment: savage-edge
`

    const items = parseEquipment(yaml)

    expect(items[0]?.enchantment).toBe('savage-edge')
  })

  it('throws when gems exceed gemSlots', () => {
    const yaml = `
items:
  - id: bad-gems
    name: Bad
    subtype: chest
    rarity: common
    tier: 0
    icon: chest
    gemSlots: 1
    gems:
      - gem-a
      - gem-b
`

    expect(() => parseEquipment(yaml)).toThrow('entry at index 0 is invalid')
  })

  it('throws when classId is not in the class catalog', () => {
    const yaml = `
items:
  - id: paladin-helm
    name: Paladin Helm
    subtype: head
    rarity: common
    tier: 0
    icon: helmet
    classId: paladin
`

    expect(() => parseEquipment(yaml)).toThrow('entry at index 0 is invalid')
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

    expect(() => parseEquipment(yaml)).toThrow('entry at index 0 is invalid')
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

    expect(() => parseEquipment(yaml)).toThrow('Equipment item ids must be unique.')
  })
})
