import { equipmentItemSubtypes } from '@/lib/items/equipmentItemSubtypes'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'

const equipmentItemSubtypeSet: ReadonlySet<string> = new Set(equipmentItemSubtypes)

export function isEquipmentItemSubtype(value: unknown): value is EquipmentItemSubtype {
  return typeof value === 'string' && equipmentItemSubtypeSet.has(value)
}
