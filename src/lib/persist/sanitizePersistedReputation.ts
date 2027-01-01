import { defaultReputationsById } from '@/config/default/loaders/reputations'
import type { ReputationState } from '@/types/reputation/reputationState'

export function sanitizePersistedReputation(state: ReputationState): ReputationState {
  const pointsByReputationId: Record<string, number> = {}

  for (const [reputationId, points] of Object.entries(state.pointsByReputationId)) {
    if (!defaultReputationsById[reputationId]) {
      continue
    }
    if (typeof points !== 'number' || !Number.isFinite(points)) {
      continue
    }
    pointsByReputationId[reputationId] = points
  }

  return { pointsByReputationId }
}