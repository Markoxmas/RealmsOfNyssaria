import { describe, expect, it } from 'vitest'
import {
  selectReputationPoints,
  selectReputationState,
} from '@/features/reputation/reputationSlice'
import reducer from '@/features/reputation/reputationSlice'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'

describe('reputationSlice', () => {
  it('starts with empty standing totals', () => {
    const state = reducer(undefined, { type: 'init' })

    expect(state.pointsByReputationId).toEqual({})
    expect(selectReputationPoints({ reputation: state }, 'palm-beach-pirates')).toBe(0)
    expect(selectReputationState({ reputation: state }).pointsByReputationId).toEqual({})
  })

  describe('battleKillsCompleted', () => {
    it('applies monkey kill reputation grants × kill count', () => {
      const next = reducer(
        undefined,
        battleKillsCompleted({
          taskId: 'task-1',
          monsterId: 'monkey',
          killCount: 5,
          expAmount: 150,
          questItems: [],
          grantedAtMs: 1,
        }),
      )

      expect(selectReputationPoints({ reputation: next }, 'palm-beach-pirates')).toBe(3000)
      expect(selectReputationPoints({ reputation: next }, 'canopy-sanctuary')).toBe(-3000)
    })
  })

  describe('craftUnitsCompleted', () => {
    it('applies sand bar craft grants × amount', () => {
      const next = reducer(
        undefined,
        craftUnitsCompleted({
          taskId: 'craft-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 5,
          exp: 200,
          materials: [{ id: 'sand-ore', amount: 5 }],
          outputs: [{ id: 'sand-bar', amount: 5 }],
        }),
      )

      expect(selectReputationPoints({ reputation: next }, 'deep-mine-consortium')).toBe(3000)
    })
  })

  describe('gatherUnitsCompleted', () => {
    it('applies palm log gather grants × amount', () => {
      const next = reducer(
        undefined,
        gatherUnitsCompleted({
          taskId: 'gather-1',
          itemId: 'palm-log',
          amount: 5,
        }),
      )

      expect(selectReputationPoints({ reputation: next }, 'strand-merchants')).toBe(3000)
    })
  })

  describe('questCompleted', () => {
    it('applies quest reputation rewards once on turn-in', () => {
      const next = reducer(
        undefined,
        questCompleted({
          questId: 'pirate-trouble',
          rewards: [],
          exp: 150,
          consumedItems: [],
        }),
      )

      expect(selectReputationPoints({ reputation: next }, 'kingdom-crown')).toBe(2400)
      expect(selectReputationPoints({ reputation: next }, 'palm-beach-pirates')).toBe(-1200)
    })
  })
})