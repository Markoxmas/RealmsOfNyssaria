import type { PersistedProfessionsState } from '@/types/persist/persistedState'

function isProfessionProgressRecord(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  return Object.values(value as Record<string, unknown>).every((entry) => {
    if (typeof entry !== 'object' || entry === null) {
      return false
    }

    const progress = entry as Record<string, unknown>
    return (
      typeof progress.level === 'number' &&
      Number.isInteger(progress.level) &&
      progress.level >= 1 &&
      typeof progress.exp === 'number' &&
      Number.isInteger(progress.exp) &&
      progress.exp >= 0
    )
  })
}

export function isPersistedProfessionsState(value: unknown): value is PersistedProfessionsState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const professions = value as Record<string, unknown>
  const progressById = professions.progressById

  return typeof progressById === 'object' && progressById !== null && isProfessionProgressRecord(progressById)
}