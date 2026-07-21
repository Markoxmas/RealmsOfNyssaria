import type { CollectableItem } from '@/types/professions/collectableItem'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionCollectableGroup } from '@/types/professions/professionCollectableGroup'

export function groupCollectablesByProfession(
  items: CollectableItem[],
  professionsInOrder: Profession[],
): ProfessionCollectableGroup[] {
  const itemsByProfessionId = new Map<string, CollectableItem[]>()

  for (const item of items) {
    const group = itemsByProfessionId.get(item.professionId)
    if (group) {
      group.push(item)
    } else {
      itemsByProfessionId.set(item.professionId, [item])
    }
  }

  return professionsInOrder.flatMap((profession) => {
    const groupItems = itemsByProfessionId.get(profession.id)
    if (!groupItems || groupItems.length === 0) {
      return []
    }

    return [{ profession, items: groupItems }]
  })
}
