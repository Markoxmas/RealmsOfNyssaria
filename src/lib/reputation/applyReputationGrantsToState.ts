import type { ReputationGrant } from '@/types/reputation/reputationGrant'
import type { ReputationState } from '@/types/reputation/reputationState'

export function applyReputationGrantsToState(
  state: ReputationState,
  grants: readonly ReputationGrant[],
  times: number,
): void {
  if (times <= 0 || grants.length === 0) {
    return
  }

  for (const grant of grants) {
    const delta = grant.amount * times
    const current = state.pointsByReputationId[grant.reputationId] ?? 0
    state.pointsByReputationId[grant.reputationId] = current + delta
  }
}