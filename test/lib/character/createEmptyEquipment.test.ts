import { describe, expect, it } from 'vitest'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'

describe('createEmptyEquipment', () => {
  it('initializes every equipment slot to null', () => {
    const equipment = createEmptyEquipment()

    for (const slotId of equipmentSlotIds) {
      expect(equipment[slotId]).toBeNull()
    }
  })
})
