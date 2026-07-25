import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherGroup } from '@/types/professions/professionGatherGroup'

/**
 * Groups place item ids under professions.
 * Uses item type/subtype and gather fields (duration, exp, level) from items.yaml.
 */
export function resolveProfessionGatherGroups(
  placeItemIds: string[],
  professionsInOrder: Profession[],
  itemsById: Record<string, Item>,
): ProfessionGatherGroup[] {
  return professionsInOrder.flatMap((profession) => {
    const professionItemIds = new Set(profession.items)

    const items = placeItemIds.flatMap((itemId) => {
      if (!professionItemIds.has(itemId)) {
        return []
      }

      const item = itemsById[itemId]
      if (
        !item ||
        item.type !== 'profession' ||
        item.subtype !== profession.id ||
        item.duration === undefined ||
        item.exp === undefined ||
        item.level === undefined
      ) {
        return []
      }

      return [
        {
          id: item.id,
          name: item.name,
          duration: item.duration,
          exp: item.exp,
          level: item.level,
        },
      ]
    })

    if (items.length === 0) {
      return []
    }

    return [{ profession, items }]
  })
}
