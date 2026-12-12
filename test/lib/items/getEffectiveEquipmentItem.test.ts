import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEffectiveEquipmentItem } from '@/lib/items/getEffectiveEquipmentItem'

describe('getEffectiveEquipmentItem', () => {
  it('uses config gems and enchantment when instance data is absent', () => {
    const base = defaultItemsById.chest
    expect(base?.type).toBe('equipment')

    if (base?.type !== 'equipment') {
      return
    }

    const effective = getEffectiveEquipmentItem(base, undefined)

    expect(effective.gems).toEqual(base.gems)
    expect(effective.enchantment).toBe(base.enchantment)
  })

  it('applies instance customization over config defaults', () => {
    const base = defaultItemsById.helmet
    expect(base?.type).toBe('equipment')

    if (base?.type !== 'equipment') {
      return
    }

    const effective = getEffectiveEquipmentItem(base, {
      gems: ['garnet-of-strength'],
      enchantment: 'savage-edge',
    })

    expect(effective.gems).toEqual(['garnet-of-strength'])
    expect(effective.enchantment).toBe('savage-edge')
  })
})