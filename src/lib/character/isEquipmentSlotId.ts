import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

const equipmentSlotIdSet: ReadonlySet<string> = new Set(equipmentSlotIds)

export function isEquipmentSlotId(value: unknown): value is EquipmentSlotId {
  return typeof value === 'string' && equipmentSlotIdSet.has(value)
}
