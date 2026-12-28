import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { sanitizeConsumableLoadout } from '@/lib/skills/sanitizeConsumableLoadout'

describe('sanitizeConsumableLoadout', () => {
  it('keeps valid consumable ids per slot', () => {
    expect(
      sanitizeConsumableLoadout(['food-ration', 'mana-flask', null], defaultItemsById),
    ).toEqual(['food-ration', 'mana-flask', null])
  })

  it('clears unknown or non-consumable ids', () => {
    expect(
      sanitizeConsumableLoadout(['helmet', 'mana-flask', 'missing'], defaultItemsById),
    ).toEqual([null, 'mana-flask', null])
  })
})