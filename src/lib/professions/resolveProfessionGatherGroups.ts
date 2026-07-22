import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherGroup } from '@/types/professions/professionGatherGroup'

/** Groups place item ids under professions that list them as gatherables. */
export function resolveProfessionGatherGroups(
  placeItemIds: string[],
  professionsInOrder: Profession[],
  itemsById: Record<string, Item>,
): ProfessionGatherGroup[] {
  const placeItemIdSet = new Set(placeItemIds)

  return professionsInOrder.flatMap((profession) => {
    const items = profession.items.flatMap((gatherItem) => {
      if (!placeItemIdSet.has(gatherItem.id)) {
        return []
      }

      const item = itemsById[gatherItem.id]
      if (!item) {
        return []
      }

      return [
        {
          id: item.id,
          name: item.name,
          duration: gatherItem.duration,
        },
      ]
    })

    if (items.length === 0) {
      return []
    }

    return [{ profession, items }]
  })
}
