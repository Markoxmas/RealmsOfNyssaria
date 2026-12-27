import { describe, expect, it } from 'vitest'
import { repackEquipmentGemsAfterExtract } from '@/lib/upgrade/repackEquipmentGemsAfterExtract'
import type { EquipmentItem } from '@/types/items/item'

function makeEquipment(gems: string[]): EquipmentItem {
  return {
    type: 'equipment',
    id: 'sword',
    name: 'Sword',
    icon: 'sword',
    subtype: 'mainHand',
    rarity: 'common',
    tier: 0,
    gemSlots: 3,
    gems,
    bonuses: [],
  }
}

describe('repackEquipmentGemsAfterExtract', () => {
  it('removes the gem at the index and repacks remaining gems', () => {
    expect(
      repackEquipmentGemsAfterExtract(makeEquipment(['a', 'b', 'c']), 0),
    ).toEqual(['b', 'c'])
    expect(
      repackEquipmentGemsAfterExtract(makeEquipment(['a', 'b', 'c']), 1),
    ).toEqual(['a', 'c'])
  })
})