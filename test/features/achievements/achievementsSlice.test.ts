import { describe, expect, it } from 'vitest'
import achievementsReducer, {
  selectAchievementsState,
  selectPendingAchievementUnlockToasts,
} from '@/features/achievements/achievementsSlice'
import { createInitialAchievementsSliceState } from '@/lib/achievements/createInitialAchievementsState'
import { achievementItemsObtained } from '@/features/achievements/achievementItemsObtained'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'

describe('achievementsReducer', () => {
  describe('battleKillsCompleted', () => {
    it('tracks lifetime monkey kills for achievements', () => {
      const initial = createInitialAchievementsSliceState()
      const next = achievementsReducer(
        initial,
        battleKillsCompleted({
          taskId: 'battle-1',
          monsterId: 'monkey',
          killCount: 2,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 2_000,
        }),
      )

      const state = selectAchievementsState({ achievements: next })
      expect(state.monsterKillCountsByMonsterId.monkey).toBe(2)
      expect(state.unlockedAtByAchievementId['monkey-slayer-i']).toBe(2_000)
      expect(state.unlockedAtByAchievementId['monkey-slayer-ii']).toBeUndefined()
    })

    it('queues unlock toasts when achievements complete', () => {
      const next = achievementsReducer(
        createInitialAchievementsSliceState(),
        battleKillsCompleted({
          taskId: 'battle-1',
          monsterId: 'monkey',
          killCount: 1,
          expAmount: 0,
          questItems: [],
          grantedAtMs: 3_000,
        }),
      )

      const toasts = selectPendingAchievementUnlockToasts({ achievements: next })
      expect(toasts).toHaveLength(1)
      expect(toasts[0]?.achievementName).toBe('Monkey botherer')
    })
  })

  describe('achievementItemsObtained', () => {
    it('tracks lifetime item obtain counts', () => {
      const next = achievementsReducer(
        createInitialAchievementsSliceState(),
        achievementItemsObtained({
          gains: [{ itemId: 'palm-log', amount: 5 }],
          obtainedAtMs: 4_000,
        }),
      )

      const state = selectAchievementsState({ achievements: next })
      expect(state.itemObtainCountsByItemId['palm-log']).toBe(5)
      expect(state.unlockedAtByAchievementId['palm-log-i']).toBe(4_000)
      expect(state.unlockedAtByAchievementId['palm-log-ii']).toBe(4_000)
    })
  })
})