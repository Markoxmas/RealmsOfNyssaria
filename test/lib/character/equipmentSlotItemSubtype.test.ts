import { describe, expect, it } from 'vitest'
import { equipmentSlotItemSubtype } from '@/lib/character/equipmentSlotItemSubtype'

describe('equipmentSlotItemSubtype', () => {
  it('maps ring slots to the ring subtype', () => {
    expect(equipmentSlotItemSubtype('ring1')).toBe('ring')
    expect(equipmentSlotItemSubtype('ring2')).toBe('ring')
  })

  it('uses the slot id as subtype for other slots', () => {
    expect(equipmentSlotItemSubtype('head')).toBe('head')
    expect(equipmentSlotItemSubtype('mainHand')).toBe('mainHand')
  })

  it('returns undefined for the mount slot', () => {
    expect(equipmentSlotItemSubtype('mount')).toBeUndefined()
  })
})
