import { describe, expect, it } from 'vitest'
import { parseChestItemsConfig } from '@/lib/items/parseChestItemsConfig'

describe('parseChestItemsConfig', () => {
  it('parses chest items', () => {
    const yaml = `
items:
  - id: test-chest
    name: Test Chest
    icon: loot-chest
    type: chest
    maxStack: 5
`

    const items = parseChestItemsConfig(yaml)
    expect(items[0]).toEqual({
      id: 'test-chest',
      name: 'Test Chest',
      icon: 'loot-chest',
      type: 'chest',
      maxStack: 5,
    })
  })
})