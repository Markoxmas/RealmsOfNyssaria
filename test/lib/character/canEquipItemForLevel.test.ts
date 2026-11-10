import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'

describe('canEquipItemForLevel', () => {
  it('allows items without a required level at any level', () => {
    const item = { ...defaultItemsById.helmet, requiredLevel: undefined }
    expect(canEquipItemForLevel(item, 1)).toBe(true)
  })

  it('requires character level to meet requiredLevel', () => {
    expect(canEquipItemForLevel(defaultItemsById['veteran-ring'], 19)).toBe(false)
    expect(canEquipItemForLevel(defaultItemsById['veteran-ring'], 20)).toBe(true)
  })
})
