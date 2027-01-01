import { describe, expect, it } from 'vitest'
import { isItemType } from '@/lib/items/isItemType'

describe('isItemType', () => {
  it('accepts known item types', () => {
    expect(isItemType('equipment')).toBe(true)
    expect(isItemType('quest')).toBe(true)
    expect(isItemType('gem')).toBe(true)
    expect(isItemType('enchantment')).toBe(true)
    expect(isItemType('consumable')).toBe(true)
    expect(isItemType('chest')).toBe(true)
  })

  it('rejects invalid type strings', () => {
    expect(isItemType('currency')).toBe(false)
    expect(isItemType(null)).toBe(false)
  })
})
