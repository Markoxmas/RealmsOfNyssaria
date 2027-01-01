import { parse } from 'yaml'
import { assertUniqueItemIds } from '@/lib/items/assertUniqueItemIds'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'
import { parseReputationGrants } from '@/lib/reputation/parseReputationGrants'
import type { ProfessionItem } from '@/types/items/item'

type RawProfessionItemsConfig = {
  items?: unknown
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isPositiveDuration(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

type ParseProfessionItemsConfigOptions = {
  knownReputationIds?: ReadonlySet<string>
}

function parseProfessionItem(
  value: unknown,
  options: ParseProfessionItemsConfigOptions,
): ProfessionItem | null {
  const base = parseItemBaseFields(value)
  if (!base) {
    return null
  }

  const item = value as Record<string, unknown>
  if (item.type !== undefined && item.type !== 'profession') {
    return null
  }

  if (typeof item.subtype !== 'string' || item.subtype.length === 0) {
    return null
  }

  // Reject equipment-only fields.
  if (
    item.tier !== undefined ||
    item.rarity !== undefined ||
    item.classId !== undefined ||
    item.requiredLevel !== undefined ||
    item.str !== undefined ||
    item.sta !== undefined ||
    item.int !== undefined ||
    item.dex !== undefined
  ) {
    return null
  }

  const hasDuration = item.duration !== undefined
  const hasExp = item.exp !== undefined
  const hasLevel = item.level !== undefined

  const reputationOnGather = parseReputationGrants(item.reputationOnGather, {
    knownReputationIds: options.knownReputationIds,
    sourceLabel: `Profession item "${base.id}"`,
    fieldName: 'reputationOnGather',
  })

  const reputationFields = reputationOnGather ? { reputationOnGather } : {}

  // Gather fields are all-or-nothing.
  if (hasDuration || hasExp || hasLevel) {
    if (
      !isPositiveDuration(item.duration) ||
      !isNonNegativeInteger(item.exp) ||
      !isPositiveInteger(item.level)
    ) {
      return null
    }

    return {
      ...base,
      type: 'profession',
      subtype: item.subtype,
      duration: item.duration,
      exp: item.exp,
      level: item.level,
      ...reputationFields,
    }
  }

  return {
    ...base,
    type: 'profession',
    subtype: item.subtype,
    ...reputationFields,
  }
}

export function parseProfessionItemsConfig(
  yamlText: string,
  options: ParseProfessionItemsConfigOptions = {},
): ProfessionItem[] {
  const raw = parse(yamlText) as RawProfessionItemsConfig

  if (!Array.isArray(raw.items)) {
    throw new Error('Profession items config "items" must be an array.')
  }

  const items = raw.items.map((entry, index) => {
    const item = parseProfessionItem(entry, options)
    if (!item) {
      throw new Error(`Profession items config entry at index ${index} is invalid.`)
    }
    return item
  })

  assertUniqueItemIds(
    items.map((item) => item.id),
    'Profession',
  )

  return items
}
