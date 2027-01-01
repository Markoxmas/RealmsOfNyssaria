import type { ReputationState } from '@/types/reputation/reputationState'

function isFiniteNumberRecord(value: unknown): value is Record<string, number> {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  for (const entry of Object.values(value)) {
    if (typeof entry !== 'number' || !Number.isFinite(entry)) {
      return false
    }
  }

  return true
}

export function isPersistedReputationState(value: unknown): value is ReputationState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const state = value as Record<string, unknown>
  return isFiniteNumberRecord(state.pointsByReputationId)
}