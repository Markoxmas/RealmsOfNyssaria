import { describe, expect, it } from 'vitest'
import {
  getFusionScaledEquipmentPrimaryAttributes,
  scaleEquipmentStatForFusionLevel,
} from '@/lib/upgrade/scaleEquipmentStatForFusionLevel'
import { testEquipmentInstance } from '../../helpers/inventoryTestFixtures'

describe('scaleEquipmentStatForFusionLevel', () => {
  it('returns the base value when fusion level is zero', () => {
    expect(scaleEquipmentStatForFusionLevel(35, 0, 10)).toBe(35)
  })

  it('floors each fusion step at a whole number', () => {
    expect(scaleEquipmentStatForFusionLevel(35, 1, 10)).toBe(38)
    expect(scaleEquipmentStatForFusionLevel(35, 4, 10)).toBe(49)
  })

  it('applies scaled primaries on equipment instances', () => {
    const item = testEquipmentInstance('crystal-blade', { fusionLevel: 2 })

    expect(getFusionScaledEquipmentPrimaryAttributes(item, 10)).toEqual({
      int: 42,
      dex: 12,
    })
  })
})