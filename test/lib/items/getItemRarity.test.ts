import { describe, expect, it } from 'vitest'
import { getItemRarity } from '@/lib/items/getItemRarity'
import type { EquipmentItem } from '@/types/items/item'

describe('getItemRarity', () => {
  it('returns rarity for equipment items', () => {
    const helmet: EquipmentItem = {
      id: 'helmet',
      name: 'Helmet',
      icon: 'helmet',
      type: 'equipment',
      subtype: 'head',
      rarity: 'uncommon',
      tier: 0,
      gemSlots: 0,
      gems: [],
      bonuses: [],
    }

    expect(getItemRarity(helmet)).toBe('uncommon')
  })

  it('returns undefined for non-equipment or missing items', () => {
    expect(
      getItemRarity({
        id: 'palm-log',
        name: 'Palm Log',
        icon: 'palmLog',
        type: 'profession',
        subtype: 'woodcutting',
      }),
    ).toBeUndefined()
    expect(getItemRarity(undefined)).toBeUndefined()
  })
})
