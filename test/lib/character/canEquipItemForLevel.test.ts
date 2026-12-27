import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { canEquipItemForLevel } from '@/lib/character/canEquipItemForLevel'

describe('canEquipItemForLevel', () => {
  it('allows items without a required level at any level', () => {
    const helmet = defaultItemsById.helmet
    expect(helmet?.type).toBe('equipment')
    if (!helmet || helmet.type !== 'equipment') {
      return
    }

    expect(canEquipItemForLevel({ ...helmet, requiredLevel: undefined }, 1)).toBe(true)
  })

  it('requires character level to meet requiredLevel', () => {
    const ring = defaultItemsById['veteran-ring']
    expect(ring?.type).toBe('equipment')
    if (!ring || ring.type !== 'equipment') {
      return
    }

    expect(canEquipItemForLevel(ring, 19)).toBe(false)
    expect(canEquipItemForLevel(ring, 20)).toBe(true)
  })
})
