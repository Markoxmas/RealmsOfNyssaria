import { parse } from 'yaml'
import { parseReputationGrants } from '@/lib/reputation/parseReputationGrants'
import type { Craft } from '@/types/professions/craft'
import type { CraftStack } from '@/types/professions/craftStack'
import type { CraftsConfig } from '@/types/professions/craftsConfig'
import type { Item } from '@/types/items/item'

type RawCraftsConfig = {
  crafts?: unknown
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function isPositiveDuration(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function isCraftStack(value: unknown): value is CraftStack {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const stack = value as Record<string, unknown>
  return (
    typeof stack.id === 'string' &&
    stack.id.length > 0 &&
    isPositiveInteger(stack.amount)
  )
}

function isCraft(value: unknown): value is Craft {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const craft = value as Record<string, unknown>

  return (
    typeof craft.id === 'string' &&
    craft.id.length > 0 &&
    isPositiveInteger(craft.level) &&
    isPositiveDuration(craft.duration) &&
    isNonNegativeInteger(craft.exp) &&
    Array.isArray(craft.materials) &&
    craft.materials.length > 0 &&
    craft.materials.every(isCraftStack) &&
    Array.isArray(craft.output) &&
    craft.output.length > 0 &&
    craft.output.every(isCraftStack)
  )
}

function attachCraftReputation(
  craft: Craft,
  raw: Record<string, unknown>,
  knownReputationIds?: ReadonlySet<string>,
): Craft {
  const reputationOnCraft = parseReputationGrants(raw.reputationOnCraft, {
    knownReputationIds,
    sourceLabel: `Craft "${craft.id}"`,
    fieldName: 'reputationOnCraft',
  })

  return reputationOnCraft ? { ...craft, reputationOnCraft } : craft
}

export function parseCraftsConfig(
  yamlText: string,
  options?: {
    itemsById?: Readonly<Record<string, Item>>
    knownReputationIds?: ReadonlySet<string>
  },
): CraftsConfig {
  const itemsById = options?.itemsById
  const raw = parse(yamlText) as RawCraftsConfig

  if (!Array.isArray(raw.crafts) || !raw.crafts.every(isCraft)) {
    throw new Error('Crafts config "crafts" must be an array of crafts.')
  }

  const ids = raw.crafts.map((craft) => craft.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Crafts config craft ids must be unique.')
  }

  if (itemsById) {
    for (const craft of raw.crafts) {
      for (const stack of [...craft.materials, ...craft.output]) {
        if (!itemsById[stack.id]) {
          throw new Error(`Craft "${craft.id}" references unknown item "${stack.id}".`)
        }
      }
    }
  }

  const crafts = raw.crafts.map((entry) =>
    attachCraftReputation(entry, entry as Record<string, unknown>, options?.knownReputationIds),
  )

  return {
    crafts,
  }
}
