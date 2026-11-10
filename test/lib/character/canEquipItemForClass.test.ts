import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'

describe('canEquipItemForClass', () => {
  it('allows items without a class restriction', () => {
    const unrestricted = {
      ...defaultItemsById.helmet,
      classId: undefined,
    }

    expect(canEquipItemForClass(unrestricted, 'mage')).toBe(true)
  })

  it('rejects items for the wrong class', () => {
    expect(canEquipItemForClass(defaultItemsById.helmet, 'mage')).toBe(false)
    expect(canEquipItemForClass(defaultItemsById.helmet, 'warrior')).toBe(true)
  })
})
