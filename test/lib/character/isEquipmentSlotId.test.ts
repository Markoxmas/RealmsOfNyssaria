import { describe, expect, it } from 'vitest'
import { isEquipmentSlotId } from '@/lib/character/isEquipmentSlotId'

describe('isEquipmentSlotId', () => {
  it('accepts configured equipment slot ids', () => {
    expect(isEquipmentSlotId('head')).toBe(true)
    expect(isEquipmentSlotId('mainHand')).toBe(true)
  })

  it('rejects unknown values', () => {
    expect(isEquipmentSlotId('belt')).toBe(false)
    expect(isEquipmentSlotId(null)).toBe(false)
  })
})
