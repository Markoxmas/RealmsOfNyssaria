import { cloneItem } from '@/lib/items/cloneItem'
import type { Item } from '@/types/items/item'

/** Creates a new runtime item from a config template id. */
export function instantiateItemFromTemplate(
  templateId: string,
  itemsById: Record<string, Item>,
): Item | undefined {
  const template = itemsById[templateId]
  if (!template) {
    return undefined
  }

  return cloneItem(template)
}