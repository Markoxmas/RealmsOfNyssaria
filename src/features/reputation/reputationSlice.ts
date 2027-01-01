import { createSlice } from '@reduxjs/toolkit'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { applyReputationGrantsToState } from '@/lib/reputation/applyReputationGrantsToState'
import { createInitialReputationState } from '@/lib/reputation/createInitialReputationState'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import type { ReputationSliceState } from '@/types/reputation/reputationSliceState'
import type { ReputationState } from '@/types/reputation/reputationState'

const initialState: ReputationSliceState = createInitialReputationState()

const reputationSlice = createSlice({
  name: 'reputation',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(battleKillsCompleted, (state, action) => {
      const monster = defaultMonstersById[action.payload.monsterId]
      if (!monster?.reputationOnKill) {
        return
      }

      applyReputationGrantsToState(state, monster.reputationOnKill, action.payload.killCount)
    })

    builder.addCase(craftUnitsCompleted, (state, action) => {
      const craft = defaultCraftsById[action.payload.craftId]
      if (!craft?.reputationOnCraft) {
        return
      }

      applyReputationGrantsToState(state, craft.reputationOnCraft, action.payload.amount)
    })

    builder.addCase(gatherUnitsCompleted, (state, action) => {
      const item = defaultItemsById[action.payload.itemId]
      if (!item || item.type !== 'profession' || !isGatherProfessionItem(item)) {
        return
      }

      if (!item.reputationOnGather) {
        return
      }

      applyReputationGrantsToState(state, item.reputationOnGather, action.payload.amount)
    })

    builder.addCase(questCompleted, (state, action) => {
      const quest = defaultQuestsById[action.payload.questId]
      if (!quest?.reputationRewards) {
        return
      }

      applyReputationGrantsToState(state, quest.reputationRewards, 1)
    })
  },
})

export const selectReputationState = (state: { reputation: ReputationState }): ReputationState =>
  state.reputation

export const selectReputationPoints = (
  state: { reputation: ReputationState },
  reputationId: string,
): number => state.reputation.pointsByReputationId[reputationId] ?? 0

export default reputationSlice.reducer