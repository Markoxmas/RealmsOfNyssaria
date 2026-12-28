import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { createInitialProfessionProgress } from '@/lib/professions/createInitialProfessionProgress'
import type { ProfessionProgress } from '@/types/professions/professionProgress'
import type { PersistedProfessionsState } from '@/types/persist/persistedState'

function isProfessionProgress(value: unknown): value is ProfessionProgress {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const progress = value as Record<string, unknown>
  return (
    typeof progress.level === 'number' &&
    Number.isInteger(progress.level) &&
    progress.level >= 1 &&
    typeof progress.exp === 'number' &&
    Number.isInteger(progress.exp) &&
    progress.exp >= 0
  )
}

/** Merges saved profession progress with the current config profession list. */
export function sanitizePersistedProfessions(value: unknown): PersistedProfessionsState {
  const saved =
    typeof value === 'object' && value !== null
      ? ((value as Record<string, unknown>).progressById as Record<string, unknown> | undefined)
      : undefined

  const progressById: Record<string, ProfessionProgress> = Object.fromEntries(
    defaultProfessionsConfig.professions.map((profession) => {
      const raw = saved?.[profession.id]
      if (raw && isProfessionProgress(raw)) {
        return [profession.id, raw]
      }

      return [profession.id, createInitialProfessionProgress()]
    }),
  )

  return { progressById }
}