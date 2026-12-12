import { describe, expect, it } from 'vitest'
import inventoryReducer from '@/features/inventory/inventorySlice'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'

describe('inventory equipment customization', () => {
  it('socketes a gem into equipment and consumes one gem from inventory', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = {
      itemId: 'sword',
      amount: 1,
      equipmentCustomization: { gems: [], enchantment: 'savage-edge' },
    }
    initial.slots[1] = { itemId: 'garnet-of-strength', amount: 2 }

    const next = inventoryReducer(
      initial,
      equipmentGemInserted({
        equipmentInventorySlotIndex: 0,
        equipmentItemId: 'sword',
        gemInventorySlotIndex: 1,
        gemId: 'garnet-of-strength',
      }),
    )

    expect(next.slots[0]?.equipmentCustomization?.gems).toEqual(['garnet-of-strength'])
    expect(next.slots[1]?.amount).toBe(1)
  })

  it('applies an enchantment and consumes one enchantment scroll', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = { itemId: 'bow', amount: 1 }
    initial.slots[2] = { itemId: 'savage-edge', amount: 1 }

    const next = inventoryReducer(
      initial,
      equipmentEnchanted({
        equipmentInventorySlotIndex: 0,
        equipmentItemId: 'bow',
        enchantmentInventorySlotIndex: 2,
        enchantmentId: 'savage-edge',
      }),
    )

    expect(next.slots[0]?.equipmentCustomization?.enchantment).toBe('savage-edge')
    expect(next.slots[2]).toBeNull()
  })

  it('extracts a socketed gem back into inventory', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = {
      itemId: 'sword',
      amount: 1,
      equipmentCustomization: {
        gems: ['garnet-of-strength'],
        enchantment: 'savage-edge',
      },
    }

    const next = inventoryReducer(
      initial,
      equipmentGemExtracted({
        equipmentInventorySlotIndex: 0,
        equipmentItemId: 'sword',
        gemSlotIndex: 0,
      }),
    )

    expect(next.slots[0]?.equipmentCustomization?.gems).toEqual([])
    expect(next.slots.some((slot) => slot?.itemId === 'garnet-of-strength')).toBe(true)
  })

  it('extracts an enchantment back into inventory and clears it on the piece', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = { itemId: 'sword', amount: 1 }

    const next = inventoryReducer(
      initial,
      equipmentEnchantmentExtracted({
        equipmentInventorySlotIndex: 0,
        equipmentItemId: 'sword',
      }),
    )

    expect(next.slots[0]?.equipmentCustomization?.enchantment).toBe(null)
    expect(next.slots.some((slot) => slot?.itemId === 'savage-edge')).toBe(true)
  })
})