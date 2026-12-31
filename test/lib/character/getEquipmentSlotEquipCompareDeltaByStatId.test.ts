import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentSlotEquipCompareDeltaByStatId } from '@/lib/character/getEquipmentSlotEquipCompareDeltaByStatId'
import { testWornItem } from '../../helpers/inventoryTestFixtures'

describe('getEquipmentSlotEquipCompareDeltaByStatId', () => {
  it('diffs direct attributes and ratings for the slot only', () => {
    const deltas = getEquipmentSlotEquipCompareDeltaByStatId(
      testWornItem('spellweave-chest'),
      testWornItem('ironskin-chest'),
      defaultItemsById,
    )

    expect(deltas.get('sta')?.deltaDirection).toBe('up')
    expect(deltas.get('int')?.deltaDirection).toBe('down')
    expect(deltas.has('atk')).toBe(false)
  })

  it('treats an empty slot as zero before equipping', () => {
    const deltas = getEquipmentSlotEquipCompareDeltaByStatId(
      null,
      testWornItem('chest'),
      defaultItemsById,
    )

    expect(deltas.get('sta')?.deltaDisplay).toBe('(+10)')
  })
})