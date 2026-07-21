import { parse } from 'yaml'
import type { CollectableItem } from '@/types/professions/collectableItem'
import type { CollectablesConfig } from '@/types/professions/collectablesConfig'

type RawCollectablesConfig = {
  items?: unknown
}

function isCollectableItem(value: unknown): value is CollectableItem {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    typeof item.duration === 'number' &&
    Number.isInteger(item.duration) &&
    item.duration > 0 &&
    typeof item.professionId === 'string' &&
    item.professionId.length > 0
  )
}

export function parseCollectablesConfig(
  yamlText: string,
  knownProfessionIds?: ReadonlySet<string>,
): CollectablesConfig {
  const raw = parse(yamlText) as RawCollectablesConfig

  if (!Array.isArray(raw.items) || !raw.items.every(isCollectableItem)) {
    throw new Error('Collectables config "items" must be an array of collectable items.')
  }

  const ids = raw.items.map((item) => item.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Collectables config item ids must be unique.')
  }

  if (knownProfessionIds) {
    for (const item of raw.items) {
      if (!knownProfessionIds.has(item.professionId)) {
        throw new Error(
          `Collectable "${item.id}" references unknown profession "${item.professionId}".`,
        )
      }
    }
  }

  return {
    items: raw.items,
  }
}
