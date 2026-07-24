import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherGroup } from '@/types/professions/professionGatherGroup'

/**
 * Groups place item ids under professions.
 * Uses item type/subtype (profession + profession id) and durations from the profession config.
 */
export function resolveProfessionGatherGroups(
  placeItemIds: string[],
  professionsInOrder: Profession[],
  itemsById: Record<string, Item>,
): ProfessionGatherGroup[] {
  return professionsInOrder.flatMap((profession) => {
    const durationByItemId = new Map(
      profession.items.map((gatherItem) => [gatherItem.id, gatherItem.duration]),
    )

    const items = placeItemIds.flatMap((itemId) => {
      const item = itemsById[itemId]
      if (!item || item.type !== 'profession' || item.subtype !== profession.id) {
        return []
      }

      const duration = durationByItemId.get(itemId)
      if (duration === undefined) {
        return []
      }

      return [
        {
          id: item.id,
          name: item.name,
          duration,
        },
      ]
    })

    if (items.length === 0) {
      return []
    }

    return [{ profession, items }]
  })
}
