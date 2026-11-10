import { describe, expect, it } from 'vitest'
import { equipmentItemSubtypes } from '@/lib/items/equipmentItemSubtypes'

describe('equipmentItemSubtypes', () => {
  it('includes standard equipment slot subtypes', () => {
    expect(equipmentItemSubtypes).toContain('head')
    expect(equipmentItemSubtypes).toContain('mainHand')
    expect(equipmentItemSubtypes.length).toBeGreaterThan(10)
  })
})
