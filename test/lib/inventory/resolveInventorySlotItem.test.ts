import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { resolveInventorySlotItem } from '@/lib/inventory/resolveInventorySlotItem'

describe('resolveInventorySlotItem', () => {
  it('returns effective equipment with socket and enchantment overrides', () => {
    const resolved = resolveInventorySlotItem(
      {
        itemId: 'helmet',
        amount: 1,
        equipmentCustomization: {
          gems: ['sapphire-of-focus'],
          enchantment: null,
        },
      },
      defaultItemsById,
    )

    expect(resolved?.type).toBe('equipment')
    if (resolved?.type !== 'equipment') {
      return
    }

    expect(resolved.gems).toEqual(['sapphire-of-focus'])
    expect(resolved.enchantment).toBeUndefined()
  })

  it('returns non-equipment items unchanged', () => {
    const resolved = resolveInventorySlotItem(
      { itemId: 'garnet-of-strength', amount: 3 },
      defaultItemsById,
    )

    expect(resolved?.type).toBe('gem')
  })
})