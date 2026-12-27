import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { canEquipItemForClass } from '@/lib/character/canEquipItemForClass'

describe('canEquipItemForClass', () => {
  it('allows items without a class restriction', () => {
    const helmet = defaultItemsById.helmet
    expect(helmet?.type).toBe('equipment')
    if (!helmet || helmet.type !== 'equipment') {
      return
    }

    expect(canEquipItemForClass({ ...helmet, classId: undefined }, 'mage')).toBe(true)
  })

  it('rejects items for the wrong class', () => {
    const helmet = defaultItemsById.helmet
    expect(helmet?.type).toBe('equipment')
    if (!helmet || helmet.type !== 'equipment') {
      return
    }

    expect(canEquipItemForClass(helmet, 'mage')).toBe(false)
    expect(canEquipItemForClass(helmet, 'warrior')).toBe(true)
  })
})
