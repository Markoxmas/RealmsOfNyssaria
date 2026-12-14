import { describe, expect, it } from 'vitest'
import {
  equipmentBottomSlotIds,
  equipmentLeftSlotIds,
  equipmentRightSlotIds,
  equipmentSlotIds,
  equipmentTopSlotIds,
  equipmentWingsSlotId,
} from '@/lib/character/equipmentSlotIds'

describe('equipmentSlotIds', () => {
  it('lists every slot exactly once across layout groups', () => {
    const grouped = [
      equipmentWingsSlotId,
      ...equipmentTopSlotIds,
      ...equipmentLeftSlotIds,
      ...equipmentRightSlotIds,
      ...equipmentBottomSlotIds,
    ]

    expect(equipmentSlotIds).toEqual(grouped)
    expect(new Set(equipmentSlotIds).size).toBe(equipmentSlotIds.length)
  })
})
