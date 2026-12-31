import { formatEquipModalIntegerDelta } from '@/lib/character/formatEquipModalStatDelta'
import { getEquipmentItemStatContributions } from '@/lib/character/getEquipmentStatContributions'
import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import { characterItemStatIds } from '@/lib/character/characterItemStatIds'
import type { CharacterItemStatId } from '@/types/character/characterItemStatId'
import type { EquipModalStatDeltaDirection } from '@/types/character/equipModalStatDeltaRow'
import type { EquipmentItem, Item } from '@/types/items/item'

export type EquipmentSlotEquipCompareDelta = {
  deltaDisplay: string
  deltaDirection: EquipModalStatDeltaDirection
}

function deltaDirection(delta: number): EquipModalStatDeltaDirection {
  if (delta > 0) {
    return 'up'
  }

  if (delta < 0) {
    return 'down'
  }

  return 'none'
}

function contributionValue(
  contributions: ReturnType<typeof getEquipmentItemStatContributions>,
  statId: CharacterItemStatId,
): number {
  if (isCharacterRatingStatId(statId)) {
    return contributions.ratings[statId]
  }

  return contributions.bonuses[statId]
}

/** Per-stat diff of what the candidate piece adds vs the item currently in the slot. */
export function getEquipmentSlotEquipCompareDeltaByStatId(
  equippedItem: EquipmentItem | null,
  candidateItem: EquipmentItem,
  itemsById: Record<string, Item>,
): Map<CharacterItemStatId, EquipmentSlotEquipCompareDelta> {
  const before = equippedItem
    ? getEquipmentItemStatContributions(equippedItem, itemsById)
    : null
  const after = getEquipmentItemStatContributions(candidateItem, itemsById)
  const deltas = new Map<CharacterItemStatId, EquipmentSlotEquipCompareDelta>()

  for (const statId of characterItemStatIds) {
    const beforeValue = before ? contributionValue(before, statId) : 0
    const afterValue = contributionValue(after, statId)
    const delta = afterValue - beforeValue
    const deltaDisplay = formatEquipModalIntegerDelta(delta)

    if (deltaDisplay === '') {
      continue
    }

    deltas.set(statId, {
      deltaDisplay,
      deltaDirection: deltaDirection(delta),
    })
  }

  return deltas
}