import type { EquipmentSlotEquipCompareDelta } from '@/lib/character/getEquipmentSlotEquipCompareDeltaByStatId'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'
import type { EquipmentTooltipStatLine } from '@/types/items/equipmentTooltipStatLine'

export function buildEquipmentTooltipStatLine(
  text: string,
  compareStatId: CharacterItemStatId | null,
  deltasByStatId: Map<CharacterItemStatId, EquipmentSlotEquipCompareDelta> | undefined,
): EquipmentTooltipStatLine {
  if (!compareStatId || !deltasByStatId) {
    return { text }
  }

  const entry = deltasByStatId.get(compareStatId)
  if (!entry || entry.deltaDisplay === '') {
    return { text }
  }

  return {
    text,
    deltaText: entry.deltaDisplay,
    deltaDirection: entry.deltaDirection,
  }
}