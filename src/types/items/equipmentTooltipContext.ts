import type { CharacterClassId } from '@/types/character/characterClassId'

/** Character context used to evaluate equipment tooltip requirement colors. */
export type EquipmentTooltipContext = {
  classId: CharacterClassId
  level: number
}
