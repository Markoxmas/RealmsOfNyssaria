import { parse } from 'yaml'
import { parseChestLootEntry } from '@/lib/chests/parseChestLootEntry'
import type { ChestDefinition } from '@/types/chests/chestDefinition'
import type { ChestsConfig } from '@/types/chests/chestsConfig'
import type { Currency } from '@/types/currency/currency'
import type { Item } from '@/types/items/item'

type RawChestsConfig = {
  chests?: unknown
}

type ParseChestsConfigOptions = {
  itemsById: Readonly<Record<string, Item>>
  currenciesById: Readonly<Record<string, Currency>>
}

export function parseChestsConfig(
  yamlSource: string,
  options: ParseChestsConfigOptions,
): ChestsConfig {
  const parsed = parse(yamlSource) as RawChestsConfig
  const rawChests = parsed.chests

  if (!Array.isArray(rawChests)) {
    throw new Error('chests.yaml must define a chests array.')
  }

  const seenItemIds = new Set<string>()
  const chests: ChestDefinition[] = []

  for (const raw of rawChests) {
    if (typeof raw !== 'object' || raw === null) {
      throw new Error('Each chest entry must be an object with itemId and rolls.')
    }

    const entry = raw as Record<string, unknown>
    if (typeof entry.itemId !== 'string' || entry.itemId.length === 0) {
      throw new Error('Each chest entry requires a non-empty itemId.')
    }

    const itemId = entry.itemId
    if (seenItemIds.has(itemId)) {
      throw new Error(`Duplicate chest loot table for itemId "${itemId}".`)
    }
    seenItemIds.add(itemId)

    const item = options.itemsById[itemId]
    if (!item || item.type !== 'chest') {
      throw new Error(`Chest itemId "${itemId}" must reference an item with type chest.`)
    }

    if (!Array.isArray(entry.rolls) || entry.rolls.length === 0) {
      throw new Error(`Chest "${itemId}" must define a non-empty rolls array.`)
    }

    const rolls = entry.rolls.map((rawRollGroup, rollIndex) => {
      if (!Array.isArray(rawRollGroup) || rawRollGroup.length === 0) {
        throw new Error(
          `Chest "${itemId}" roll at index ${rollIndex} must be a non-empty array of outcomes.`,
        )
      }

      return rawRollGroup.map((rawOutcome, outcomeIndex) =>
        parseChestLootEntry(
          rawOutcome,
          `Chest "${itemId}" roll ${rollIndex} outcome ${outcomeIndex}`,
          options.itemsById,
          options.currenciesById,
        ),
      )
    })

    chests.push({ itemId, rolls })
  }

  return { chests }
}