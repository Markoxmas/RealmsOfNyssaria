import type { ReputationState } from '@/types/reputation/reputationState'

export function createInitialReputationState(): ReputationState {
  return {
    pointsByReputationId: {},
  }
}