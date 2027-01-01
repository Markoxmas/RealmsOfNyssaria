import { describe, expect, it } from 'vitest'
import { defaultChestsByItemId } from '@/config/default/loaders/chests'
import { rollChestLoot } from '@/lib/chests/rollChestLoot'

describe('rollChestLoot', () => {
  it('returns one grant per roll group', () => {
    const chest = defaultChestsByItemId['palm-beach-loot-chest']
    expect(chest).toBeDefined()

    const grants = rollChestLoot(chest, () => 0)
    expect(grants).toHaveLength(chest.rolls.length)
  })

  it('picks the first weighted outcome when random is 0', () => {
    const chest = defaultChestsByItemId['palm-beach-loot-chest']
    expect(chest).toBeDefined()

    const grants = rollChestLoot(chest, () => 0)
    expect(grants[0]).toEqual({ kind: 'gold', amount: 75 })
  })

  it('can return gold or items from later roll groups', () => {
    const chest = defaultChestsByItemId['palm-beach-loot-chest']
    expect(chest).toBeDefined()

    let call = 0
    const grants = rollChestLoot(chest, () => {
      call += 1
      return call === 1 ? 0 : 0.99
    })

    expect(grants[1]).toEqual({ kind: 'item', itemId: 'monkey-token', amount: 1 })
  })

  it('respects weighted outcomes on the first roll group', () => {
    const chest = defaultChestsByItemId['palm-beach-loot-chest']
    expect(chest).toBeDefined()

    const grants = rollChestLoot(chest, () => 0.5)
    expect(grants[0]).toEqual({ kind: 'item', itemId: 'ring', amount: 1 })
  })
})