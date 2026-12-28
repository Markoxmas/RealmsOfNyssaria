import { describe, expect, it } from 'vitest'
import { itemMatchesInventoryFilterTab } from '@/lib/inventory/itemMatchesInventoryFilterTab'
import { testItem } from '../../helpers/inventoryTestFixtures'

describe('itemMatchesInventoryFilterTab', () => {
  it('matches equipment tab only for equipment items', () => {
    expect(itemMatchesInventoryFilterTab(testItem('helmet'), 'equipment')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('palm-log'), 'equipment')).toBe(false)
  })

  it('matches profession tab only for profession items', () => {
    expect(itemMatchesInventoryFilterTab(testItem('palm-log'), 'profession')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('helmet'), 'profession')).toBe(false)
  })

  it('matches consumable tab only for consumable items', () => {
    expect(itemMatchesInventoryFilterTab(testItem('food-ration'), 'consumable')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('helmet'), 'consumable')).toBe(false)
  })

  it('matches upgrade tab for gems and enchantments', () => {
    expect(itemMatchesInventoryFilterTab(testItem('garnet-of-strength'), 'upgrade')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('savage-edge'), 'upgrade')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('helmet'), 'upgrade')).toBe(false)
  })

  it('matches quest tab only for quest items', () => {
    expect(itemMatchesInventoryFilterTab(testItem('monkey-token'), 'quest')).toBe(true)
    expect(itemMatchesInventoryFilterTab(testItem('helmet'), 'quest')).toBe(false)
  })
})