import { describe, expect, it } from 'vitest'
import { applyReputationGrantsToState } from '@/lib/reputation/applyReputationGrantsToState'
import { createInitialReputationState } from '@/lib/reputation/createInitialReputationState'

describe('applyReputationGrantsToState', () => {
  it('adds scaled grant amounts per reputation id', () => {
    const state = createInitialReputationState()

    applyReputationGrantsToState(
      state,
      [
        { reputationId: 'palm-beach-pirates', amount: 600 },
        { reputationId: 'canopy-sanctuary', amount: -600 },
      ],
      5,
    )

    expect(state.pointsByReputationId['palm-beach-pirates']).toBe(3000)
    expect(state.pointsByReputationId['canopy-sanctuary']).toBe(-3000)
  })

  it('ignores zero or negative times', () => {
    const state = createInitialReputationState()
    state.pointsByReputationId['palm-beach-pirates'] = 10

    applyReputationGrantsToState(state, [{ reputationId: 'palm-beach-pirates', amount: 5 }], 0)

    expect(state.pointsByReputationId['palm-beach-pirates']).toBe(10)
  })
})