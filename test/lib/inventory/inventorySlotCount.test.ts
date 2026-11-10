import { describe, expect, it } from 'vitest'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'

describe('inventorySlotCount', () => {
  it('matches the fixed inventory slot total', () => {
    expect(inventorySlotCount).toBe(100)
  })
})
