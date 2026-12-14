import { describe, expect, it } from 'vitest'
import { cloneItem } from '@/lib/items/cloneItem'
import type { EquipmentItem } from '@/types/items/item'

describe('cloneItem', () => {
  it('copies equipment gems into a new array', () => {
    const source: EquipmentItem = {
      type: 'equipment',
      id: 'sword',
      name: 'Sword',
      icon: 'sword',
      subtype: 'mainHand',
      rarity: 'common',
      tier: 0,
      gemSlots: 2,
      gems: ['garnet-of-strength'],
      bonuses: [],
      enchantment: 'savage-edge',
    }

    const cloned = cloneItem(source) as EquipmentItem
    cloned.gems.push('ruby-of-stamina')

    expect(source.gems).toEqual(['garnet-of-strength'])
    expect(cloned.gems).toEqual(['garnet-of-strength', 'ruby-of-stamina'])
    expect(cloned.enchantment).toBe('savage-edge')
  })
})