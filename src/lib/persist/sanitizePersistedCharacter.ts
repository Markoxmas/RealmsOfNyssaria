import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import { isSubclassForClass } from '@/lib/character/isSubclassForClass'
import { isPersistedCharacter } from '@/lib/persist/isPersistedCharacter'
import { migratePersistedWingsEquipmentSlot } from '@/lib/persist/migratePersistedWingsEquipmentSlot'
import { cloneItem } from '@/lib/items/cloneItem'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'
import type { CharacterEquipment } from '@/types/character/characterEquipment'
import type { EquipmentItem } from '@/types/items/item'
import type { PersistedCharacterState } from '@/types/persist/persistedState'

function sanitizeEquipment(equipment: Character['equipment']): CharacterEquipment {
  const next = {} as CharacterEquipment

  for (const slotId of equipmentSlotIds) {
    const slot = equipment[slotId]
    if (slot === null) {
      next[slotId] = null
      continue
    }

    if (defaultItemsById[slot.item.id] === undefined || slot.item.type !== 'equipment') {
      next[slotId] = null
      continue
    }

    next[slotId] = { item: cloneItem(slot.item) as EquipmentItem }
  }

  return next
}

/** Restores character snapshot; drops invalid equipment and recomputes combat stats. */
export function sanitizePersistedCharacter(value: unknown): PersistedCharacterState | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined
  }

  const migrated = migratePersistedWingsEquipmentSlot({ character: value }) as {
    character: unknown
  }
  const record = migrated.character as Record<string, unknown>
  const rawCharacter = record.character

  if (!isPersistedCharacter(rawCharacter)) {
    return undefined
  }

  let subclassId = rawCharacter.subclassId
  if (subclassId !== null && !isSubclassForClass(rawCharacter.classId, subclassId)) {
    subclassId = null
  }

  const killExpRate =
    typeof rawCharacter.killExpRate === 'number' && Number.isFinite(rawCharacter.killExpRate)
      ? rawCharacter.killExpRate
      : 0
  const killGoldRate =
    typeof rawCharacter.killGoldRate === 'number' && Number.isFinite(rawCharacter.killGoldRate)
      ? rawCharacter.killGoldRate
      : 0

  const hydrated = recalculateCharacterCombatStats({
    ...rawCharacter,
    killExpRate,
    killGoldRate,
    subclassId,
    equipment: sanitizeEquipment(rawCharacter.equipment),
    hp: Math.min(rawCharacter.hp, rawCharacter.totalHp),
    resource: Math.min(rawCharacter.resource, rawCharacter.totalResource),
    shield: Math.max(0, rawCharacter.shield),
  })

  return { character: hydrated }
}