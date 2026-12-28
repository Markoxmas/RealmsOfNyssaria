import type { Item } from '@/types/items/item'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'

const emptyConsumableLoadout = (): ConsumableLoadout => [null, null, null]

/** Keeps valid consumable template ids for restore from save data. */
export function sanitizeConsumableLoadout(
  raw: unknown,
  itemsById: Readonly<Record<string, Item>>,
): ConsumableLoadout {
  const next = emptyConsumableLoadout()
  if (!Array.isArray(raw)) {
    return next
  }

  for (let index = 0; index < consumableLoadoutSlotCount; index += 1) {
    const entry = index < raw.length ? raw[index] : null
    if (typeof entry !== 'string' || entry.length === 0) {
      next[index as 0 | 1 | 2] = null
      continue
    }

    const item = itemsById[entry]
    next[index as 0 | 1 | 2] = item?.type === 'consumable' ? entry : null
  }

  return next
}