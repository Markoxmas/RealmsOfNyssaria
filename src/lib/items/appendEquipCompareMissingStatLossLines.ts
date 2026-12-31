import { characterItemStatIds } from '@/lib/character/characterItemStatIds'
import { buildEquipmentTooltipStatLine } from '@/lib/items/buildEquipmentTooltipStatLine'
import { formatEquipCompareZeroStatTooltipLine } from '@/lib/items/formatEquipCompareZeroStatTooltipLine'
import type { EquipmentSlotEquipCompareDelta } from '@/lib/character/getEquipmentSlotEquipCompareDeltaByStatId'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'
import type { EquipmentTooltipStatLine } from '@/types/items/equipmentTooltipStatLine'

/** Adds loss lines for stats dropped when swapping (e.g. Haste on old gear, absent on new). */
export function appendEquipCompareMissingStatLossLines(
  stats: EquipmentTooltipStatLine[],
  shownStatIds: Set<CharacterItemStatId>,
  deltasByStatId: Map<CharacterItemStatId, EquipmentSlotEquipCompareDelta> | undefined,
): void {
  if (!deltasByStatId) {
    return
  }

  for (const statId of characterItemStatIds) {
    if (shownStatIds.has(statId)) {
      continue
    }

    const entry = deltasByStatId.get(statId)
    if (!entry || entry.deltaDirection !== 'down') {
      continue
    }

    stats.push(
      buildEquipmentTooltipStatLine(
        formatEquipCompareZeroStatTooltipLine(statId),
        statId,
        deltasByStatId,
      ),
    )
  }
}