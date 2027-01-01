import { describe, expect, it } from 'vitest'
import inventoryReducer from '@/features/inventory/inventorySlice'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentFused } from '@/features/inventory/equipmentFused'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'
import {
  testEquipmentInstance,
  testInventorySlot,
} from '../../helpers/inventoryTestFixtures'

describe('inventory equipment customization', () => {
  it('socketes a gem into equipment and consumes one gem from inventory', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = {
      item: testEquipmentInstance('sword', { gems: [], enchantment: 'savage-edge' }),
      amount: 1,
    }
    initial.slots[1] = testInventorySlot('garnet-of-strength', 2)

    const next = inventoryReducer(
      initial,
      equipmentGemInserted({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        equipmentItemId: 'sword',
        gemInventorySlotIndex: 1,
        gemId: 'garnet-of-strength',
      }),
    )

    expect(next.slots[0]?.item.type).toBe('equipment')
    if (next.slots[0]?.item.type === 'equipment') {
      expect(next.slots[0].item.gems).toEqual(['garnet-of-strength'])
    }
    expect(next.slots[1]?.amount).toBe(1)
  })

  it('applies an enchantment and consumes one enchantment scroll', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = testInventorySlot('bow', 1)
    initial.slots[2] = testInventorySlot('savage-edge', 1)

    const next = inventoryReducer(
      initial,
      equipmentEnchanted({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        equipmentItemId: 'bow',
        enchantmentInventorySlotIndex: 2,
        enchantmentId: 'savage-edge',
      }),
    )

    expect(next.slots[0]?.item.type).toBe('equipment')
    if (next.slots[0]?.item.type === 'equipment') {
      expect(next.slots[0].item.enchantment).toBe('savage-edge')
    }
    expect(next.slots[2]).toBeNull()
  })

  it('extracts a socketed gem back into inventory', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = {
      item: testEquipmentInstance('sword', {
        gems: ['garnet-of-strength'],
        enchantment: 'savage-edge',
      }),
      amount: 1,
    }

    const next = inventoryReducer(
      initial,
      equipmentGemExtracted({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        equipmentItemId: 'sword',
        gemSlotIndex: 0,
        gemId: 'garnet-of-strength',
      }),
    )

    expect(next.slots[0]?.item.type).toBe('equipment')
    if (next.slots[0]?.item.type === 'equipment') {
      expect(next.slots[0].item.gems).toEqual([])
    }
    expect(next.slots.some((slot) => slot?.item.id === 'garnet-of-strength')).toBe(true)
  })

  it('extracts an enchantment back into inventory and clears it on the piece', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = testInventorySlot('sword', 1)

    const next = inventoryReducer(
      initial,
      equipmentEnchantmentExtracted({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        equipmentItemId: 'sword',
        enchantmentId: 'savage-edge',
      }),
    )

    expect(next.slots[0]?.item.type).toBe('equipment')
    if (next.slots[0]?.item.type === 'equipment') {
      expect(next.slots[0].item.enchantment).toBeUndefined()
    }
    expect(next.slots.some((slot) => slot?.item.id === 'savage-edge')).toBe(true)
  })

  it('fuses a duplicate into keeper equipment and increments fusion level', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[0] = testInventorySlot('crystal-blade', 1)
    initial.slots[1] = testInventorySlot('crystal-blade', 1)

    const next = inventoryReducer(
      initial,
      equipmentFused({
        location: { kind: 'inventory', inventorySlotIndex: 0 },
        equipmentItemId: 'crystal-blade',
        donorInventorySlotIndex: 1,
        donorItemId: 'crystal-blade',
      }),
    )

    expect(next.slots[1]).toBeNull()
    expect(next.slots[0]?.item.type).toBe('equipment')
    if (next.slots[0]?.item.type === 'equipment') {
      expect(next.slots[0].item.fusionLevel).toBe(1)
    }
  })

  it('consumes a donor from inventory when fusing into worn gear without changing other bag equipment', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[1] = testInventorySlot('crystal-blade', 1)

    const next = inventoryReducer(
      initial,
      equipmentFused({
        location: { kind: 'equipped', slotId: 'mainHand' },
        equipmentItemId: 'crystal-blade',
        donorInventorySlotIndex: 1,
        donorItemId: 'crystal-blade',
      }),
    )

    expect(next.slots[1]).toBeNull()
  })

  it('consumes a gem from inventory when socketing worn gear without changing bag equipment', () => {
    const initial = { ...createEmptyInventoryState() }
    initial.slots[1] = testInventorySlot('garnet-of-strength', 2)

    const next = inventoryReducer(
      initial,
      equipmentGemInserted({
        location: { kind: 'equipped', slotId: 'mainHand' },
        equipmentItemId: 'sword',
        gemInventorySlotIndex: 1,
        gemId: 'garnet-of-strength',
      }),
    )

    expect(next.slots[1]?.amount).toBe(1)
    expect(next.slots[0]).toBeNull()
  })
})