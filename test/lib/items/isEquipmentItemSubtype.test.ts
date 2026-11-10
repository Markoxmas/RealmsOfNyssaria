import { describe, expect, it } from 'vitest'
import { isEquipmentItemSubtype } from '@/lib/items/isEquipmentItemSubtype'

describe('isEquipmentItemSubtype', () => {
  it('accepts valid equipment subtypes', () => {
    expect(isEquipmentItemSubtype('chest')).toBe(true)
    expect(isEquipmentItemSubtype('offHand')).toBe(true)
  })

  it('rejects invalid subtype strings', () => {
    expect(isEquipmentItemSubtype('weapon')).toBe(false)
    expect(isEquipmentItemSubtype(42)).toBe(false)
  })
})
