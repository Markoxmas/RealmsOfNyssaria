import { createSlice } from '@reduxjs/toolkit'
import { questAccepted } from '@/features/quests/questAccepted'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { defaultQuestsConfig } from '@/config/default/loaders/quests'
import type { QuestEntry } from '@/types/quests/questEntry'

type QuestsState = {
  byId: Record<string, QuestEntry>
}

const initialState: QuestsState = {
  byId: {},
}

const questsSlice = createSlice({
  name: 'quests',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(questAccepted, (state, action) => {
      const existing = state.byId[action.payload.questId]
      if (existing) {
        return
      }

      state.byId[action.payload.questId] = {
        status: 'ongoing',
        killsByTargetId: {},
      }
    })
    builder.addCase(questCompleted, (state, action) => {
      const entry = state.byId[action.payload.questId]
      if (!entry || entry.status !== 'ongoing') {
        return
      }

      entry.status = 'completed'
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      if (action.payload.killCount <= 0) {
        return
      }

      for (const quest of defaultQuestsConfig.quests) {
        const entry = state.byId[quest.id]
        if (!entry || entry.status !== 'ongoing') {
          continue
        }

        const tracksMonster = quest.assignments.some(
          (assignment) =>
            assignment.type === 'kill' && assignment.targetId === action.payload.monsterId,
        )

        if (!tracksMonster) {
          continue
        }

        const previous = entry.killsByTargetId[action.payload.monsterId] ?? 0
        entry.killsByTargetId[action.payload.monsterId] = previous + action.payload.killCount
      }
    })
  },
})

export const selectQuestEntries = (state: { quests: QuestsState }) => state.quests.byId
export const selectQuestEntry = (state: { quests: QuestsState }, questId: string) =>
  state.quests.byId[questId]

export default questsSlice.reducer
