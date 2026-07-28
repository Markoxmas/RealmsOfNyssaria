import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

/** Resolves all gather items listed on a profession for the professions page. */
export function resolveProfessionCatalogItems(
  profession: Profession,
  itemsById: Record<string, Item>,
): ProfessionGatherItem[] {
  return profession.items.flatMap((itemId) => {
    const item = itemsById[itemId]
    if (!item || !isGatherProfessionItem(item)) {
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
}
