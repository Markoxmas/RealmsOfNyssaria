import { describe, expect, it } from 'vitest'
import { migratePersistedWingsEquipmentSlot } from '@/lib/persist/migratePersistedWingsEquipmentSlot'

describe('migratePersistedWingsEquipmentSlot', () => {
  it('replaces a legacy wings slot with an empty mount slot', () => {
    const migrated = migratePersistedWingsEquipmentSlot({
      character: {
        character: {
          equipment: {
            wings: { item: { id: 'angel-wings' } },
            head: null,
          },
        },
      },
    }) as {
      character: { character: { equipment: Record<string, unknown> } }
    }

    expect(migrated.character.character.equipment.mount).toBeNull()
    expect(migrated.character.character.equipment.wings).toBeUndefined()
    expect(migrated.character.character.equipment.head).toBeNull()
  })
})
