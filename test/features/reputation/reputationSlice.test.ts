import { describe, expect, it } from 'vitest'
import { selectReputationPoints, selectReputationState } from '@/features/reputation/reputationSlice'
import reducer from '@/features/reputation/reputationSlice'

describe('reputationSlice', () => {
  it('starts with empty standing totals', () => {
    const state = reducer(undefined, { type: 'init' })

    expect(state.pointsByReputationId).toEqual({})
    expect(selectReputationPoints({ reputation: state }, 'palm-beach-pirates')).toBe(0)
    expect(selectReputationState({ reputation: state }).pointsByReputationId).toEqual({})
  })
})