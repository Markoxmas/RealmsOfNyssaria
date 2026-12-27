import { describe, expect, it } from 'vitest'
import { defaultMaxStack } from '@/lib/inventory/defaultMaxStack'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import type { EquipmentItem, ProfessionItem } from '@/types/items/item'

describe('getItemMaxStack', () => {
  it('returns 1 for equipment items', () => {
    const helmet: EquipmentItem = {
      id: 'helmet',
      name: 'Helmet',
      icon: 'helmet',
      type: 'equipment',
      subtype: 'head',
      rarity: 'common',
      tier: 0,
      gemSlots: 0,
      gems: [],
      bonuses: [],
    }

    expect(getItemMaxStack(helmet)).toBe(1)
  })

  it('returns the item maxStack for stackable profession items when set', () => {
    const ore: ProfessionItem = {
      id: 'sand-ore',
      name: 'Sand Ore',
      icon: 'sandOre',
      type: 'profession',
      subtype: 'mining',
      maxStack: 500,
    }

    expect(getItemMaxStack(ore)).toBe(500)
  })

  it('returns defaultMaxStack when maxStack is omitted', () => {
    const log: ProfessionItem = {
      id: 'palm-log',
      name: 'Palm Log',
      icon: 'palmLog',
      type: 'profession',
      subtype: 'woodcutting',
    }

    expect(getItemMaxStack(log)).toBe(defaultMaxStack)
  })
})
