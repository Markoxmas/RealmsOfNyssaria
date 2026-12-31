import { describe, expect, it } from 'vitest'
import questsReducer, {
  selectQuestEntries,
  selectQuestEntry,
} from '@/features/quests/questsSlice'
import { questAccepted } from '@/features/quests/questAccepted'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'

const emptyQuestsState = { byId: {} }

function questCompletedPayload(questId: string) {
  return questCompleted({
    questId,
    rewards: [],
    exp: 0,
    consumedItems: [],
  })
}

function battleKills(monsterId: string, killCount: number) {
  return battleKillsCompleted({
    taskId: 'battle-1',
    monsterId,
    killCount,
    expAmount: 0,
    questItems: [],
    grantedAtMs: 1_000,
  })
}

describe('questsReducer', () => {
  describe('questAccepted', () => {
    it('creates an ongoing quest entry with empty kill progress', () => {
      const next = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )

      expect(next.byId['pirate-trouble']).toEqual({
        status: 'ongoing',
        killsByTargetId: {},
      })
    })

    it('does not overwrite an existing quest entry', () => {
      const accepted = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )
      const withKills = questsReducer(
        accepted,
        battleKills('pirate', 2),
      )

      const next = questsReducer(withKills, questAccepted({ questId: 'pirate-trouble' }))

      expect(next.byId['pirate-trouble']).toEqual({
        status: 'ongoing',
        killsByTargetId: { pirate: 2 },
      })
    })
  })

  describe('questCompleted', () => {
    it('marks an ongoing quest as completed', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )

      const next = questsReducer(ongoing, questCompletedPayload('pirate-trouble'))

      expect(next.byId['pirate-trouble']?.status).toBe('completed')
    })

    it('leaves state unchanged when the quest was never accepted', () => {
      const next = questsReducer(
        emptyQuestsState,
        questCompletedPayload('pirate-trouble'),
      )

      expect(next).toEqual(emptyQuestsState)
    })

    it('leaves a completed quest unchanged', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )
      const completed = questsReducer(ongoing, questCompletedPayload('pirate-trouble'))

      const next = questsReducer(completed, questCompletedPayload('pirate-trouble'))

      expect(next.byId['pirate-trouble']?.status).toBe('completed')
    })
  })

  describe('battleKillsCompleted', () => {
    it('adds kill progress for ongoing quests that track the monster', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )

      const next = questsReducer(ongoing, battleKills('pirate', 3))

      expect(next.byId['pirate-trouble']?.killsByTargetId).toEqual({ pirate: 3 })
    })

    it('stacks kill progress across multiple battle completions', () => {
      let state = questsReducer(emptyQuestsState, questAccepted({ questId: 'pirate-trouble' }))
      state = questsReducer(state, battleKills('pirate', 2))
      state = questsReducer(state, battleKills('pirate', 4))

      expect(state.byId['pirate-trouble']?.killsByTargetId).toEqual({ pirate: 6 })
    })

    it('does not change kill progress when the monster is not a quest target', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )

      const next = questsReducer(ongoing, battleKills('monkey', 5))

      expect(next.byId['pirate-trouble']?.killsByTargetId).toEqual({})
    })

    it('does not update quests without a kill assignment for that monster', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'timber-for-the-jetty' }),
      )

      const next = questsReducer(ongoing, battleKills('pirate', 3))

      expect(next.byId['timber-for-the-jetty']?.killsByTargetId).toEqual({})
    })

    it('ignores kill progress when killCount is zero', () => {
      const ongoing = questsReducer(
        emptyQuestsState,
        questAccepted({ questId: 'pirate-trouble' }),
      )

      const next = questsReducer(ongoing, battleKills('pirate', 0))

      expect(next.byId['pirate-trouble']?.killsByTargetId).toEqual({})
    })

    it('does not count kills for quests that are not accepted', () => {
      const next = questsReducer(emptyQuestsState, battleKills('pirate', 5))

      expect(next.byId).toEqual({})
    })
  })
})

describe('selectQuestEntry', () => {
  it('returns a single quest entry from root state', () => {
    const entry = { status: 'ongoing' as const, killsByTargetId: {} }
    const root = { quests: { byId: { 'pirate-trouble': entry } } }

    expect(selectQuestEntry(root, 'pirate-trouble')).toBe(entry)
  })
})

describe('selectQuestEntries', () => {
  it('returns all quest entries from root state', () => {
    const byId = {
      'pirate-trouble': { status: 'ongoing' as const, killsByTargetId: {} },
    }
    const root = { quests: { byId } }

    expect(selectQuestEntries(root)).toBe(byId)
  })
})
