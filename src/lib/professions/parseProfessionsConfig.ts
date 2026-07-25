import { parse } from 'yaml'
import { isProfessionKind } from '@/lib/professions/isProfessionKind'
import type { Craft } from '@/types/crafting/craft'
import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionsConfig } from '@/types/professions/professionsConfig'

type RawProfessionsConfig = {
  professions?: unknown
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function isProfession(value: unknown): value is Profession {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const profession = value as Record<string, unknown>

  return (
    typeof profession.id === 'string' &&
    profession.id.length > 0 &&
    typeof profession.name === 'string' &&
    profession.name.length > 0 &&
    isProfessionKind(profession.kind) &&
    isPositiveInteger(profession.maxLevel) &&
    isPositiveInteger(profession.baseExp) &&
    isPositiveNumber(profession.expConst) &&
    Array.isArray(profession.items) &&
    profession.items.every((itemId) => typeof itemId === 'string' && itemId.length > 0)
  )
}

export function parseProfessionsConfig(
  yamlText: string,
  options?: {
    itemsById?: Readonly<Record<string, Item>>
    craftsById?: Readonly<Record<string, Craft>>
  },
): ProfessionsConfig {
  const raw = parse(yamlText) as RawProfessionsConfig

  if (!Array.isArray(raw.professions) || !raw.professions.every(isProfession)) {
    throw new Error('Professions config "professions" must be an array of professions.')
  }

  const ids = raw.professions.map((profession) => profession.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Professions config profession ids must be unique.')
  }

  const itemsById = options?.itemsById
  const craftsById = options?.craftsById

  for (const profession of raw.professions) {
    if (new Set(profession.items).size !== profession.items.length) {
      throw new Error(`Profession "${profession.id}" has duplicate item ids.`)
    }

    if (profession.kind === 'gather' && itemsById) {
      for (const itemId of profession.items) {
        const item = itemsById[itemId]
        if (!item) {
          throw new Error(
            `Profession "${profession.id}" references unknown item "${itemId}".`,
          )
        }

        if (item.type !== 'profession') {
          throw new Error(
            `Profession "${profession.id}" references item "${itemId}" which is not type profession.`,
          )
        }

        if (item.subtype !== undefined && item.subtype !== profession.id) {
          throw new Error(
            `Profession "${profession.id}" references item "${itemId}" with subtype "${item.subtype}".`,
          )
        }

        if (
          item.duration === undefined ||
          item.exp === undefined ||
          item.level === undefined
        ) {
          throw new Error(
            `Gather profession item "${itemId}" must define duration, exp, and level.`,
          )
        }
      }
    }

    if (profession.kind === 'craft' && craftsById) {
      for (const craftId of profession.items) {
        if (!craftsById[craftId]) {
          throw new Error(
            `Profession "${profession.id}" references unknown craft "${craftId}".`,
          )
        }
      }
    }
  }

  return {
    professions: raw.professions,
  }
}
