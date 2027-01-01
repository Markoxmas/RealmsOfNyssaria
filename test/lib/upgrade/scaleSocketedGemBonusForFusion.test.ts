import { describe, expect, it } from 'vitest'
import { scaleSocketedGemBonusForFusion } from '@/lib/upgrade/scaleSocketedGemBonusForFusion'
import { testEquipmentInstance } from '../../helpers/inventoryTestFixtures'

describe('scaleSocketedGemBonusForFusion', () => {
  it('scales rating stats from socketed gems with fusion level', () => {
    const item = testEquipmentInstance('crystal-blade', { fusionLevel: 2 })

    expect(
      scaleSocketedGemBonusForFusion({ stat: 'ferocity', value: 55 }, item, 10),
    ).toEqual({ stat: 'ferocity', value: 66 })
    expect(
      scaleSocketedGemBonusForFusion({ stat: 'vampirism', value: 125 }, item, 10),
    ).toEqual({ stat: 'vampirism', value: 150 })
  })

  it('leaves non-rating gem stats unchanged', () => {
    const item = testEquipmentInstance('crystal-blade', { fusionLevel: 4 })

    expect(scaleSocketedGemBonusForFusion({ stat: 'str', value: 5 }, item, 10)).toEqual({
      stat: 'str',
      value: 5,
    })
  })
})