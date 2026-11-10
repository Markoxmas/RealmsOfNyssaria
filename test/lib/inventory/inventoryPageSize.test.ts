import { describe, expect, it } from 'vitest'
import { inventoryPageSize } from '@/lib/inventory/inventoryPageSize'

describe('inventoryPageSize', () => {
  it('matches the fixed inventory page size', () => {
    expect(inventoryPageSize).toBe(50)
  })
})
