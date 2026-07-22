import { parse } from 'yaml'
import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherItemRef } from '@/types/professions/professionGatherItemRef'
import type { ProfessionsConfig } from '@/types/professions/professionsConfig'

type RawProfessionsConfig = {
  professions?: unknown
}

function isProfessionGatherItemRef(value: unknown): value is ProfessionGatherItemRef {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.duration === 'number' &&
    Number.isFinite(item.duration) &&
    item.duration > 0
  )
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
    Array.isArray(profession.items) &&
    profession.items.every(isProfessionGatherItemRef)
  )
}

export function parseProfessionsConfig(
  yamlText: string,
  knownItemIds?: ReadonlySet<string>,
): ProfessionsConfig {
  const raw = parse(yamlText) as RawProfessionsConfig

  if (!Array.isArray(raw.professions) || !raw.professions.every(isProfession)) {
    throw new Error('Professions config "professions" must be an array of professions.')
  }

  const ids = raw.professions.map((profession) => profession.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Professions config profession ids must be unique.')
  }

  if (knownItemIds) {
    for (const profession of raw.professions) {
      const itemIds = profession.items.map((item) => item.id)
      if (new Set(itemIds).size !== itemIds.length) {
        throw new Error(`Profession "${profession.id}" has duplicate gather item ids.`)
      }

      for (const item of profession.items) {
        if (!knownItemIds.has(item.id)) {
          throw new Error(
            `Profession "${profession.id}" references unknown item "${item.id}".`,
          )
        }
      }
    }
  }

  return {
    professions: raw.professions,
  }
}
