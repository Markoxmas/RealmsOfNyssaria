import { describe, expect, it } from 'vitest'
import { equipmentSlotLabel } from '@/lib/character/equipmentSlotLabel'

describe('equipmentSlotLabel', () => {
  it('returns display labels for equipment slots', () => {
    expect(equipmentSlotLabel('head')).toBe('Head')
    expect(equipmentSlotLabel('ring1')).toBe('Ring')
  })
})
