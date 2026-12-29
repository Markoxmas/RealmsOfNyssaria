import { describe, expect, it } from 'vitest'
import {
  equipmentBottomSlotIds,
  equipmentLeftSlotIds,
  equipmentRightSlotIds,
  equipmentSlotIds,
  equipmentTopSlotIds,
  equipmentMountSlotId,
} from '@/lib/character/equipmentSlotIds'

describe('equipmentSlotIds', () => {
  it('lists every slot exactly once across layout groups', () => {
    const grouped = [
      ...equipmentTopSlotIds,
      ...equipmentLeftSlotIds,
      ...equipmentRightSlotIds,
      ...equipmentBottomSlotIds,
    ]

    expect(equipmentSlotIds).toEqual(grouped)
    expect(equipmentBottomSlotIds).toContain(equipmentMountSlotId)
    expect(new Set(equipmentSlotIds).size).toBe(equipmentSlotIds.length)
  })
})
