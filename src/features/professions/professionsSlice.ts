import { createSlice } from '@reduxjs/toolkit'
import { defaultItemsById } from '@/config/default/items'
import { defaultProfessionsById, defaultProfessionsConfig } from '@/config/default/professions'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { applyProfessionExpGain } from '@/lib/professions/applyProfessionExpGain'
import { createInitialProfessionProgress } from '@/lib/professions/createInitialProfessionProgress'
import type { ProfessionProgress } from '@/types/professions/professionProgress'

type ProfessionsState = {
  progressById: Record<string, ProfessionProgress>
}

const initialState: ProfessionsState = {
  progressById: Object.fromEntries(
    defaultProfessionsConfig.professions.map((profession) => [
      profession.id,
      createInitialProfessionProgress(),
    ]),
  ),
}

const professionsSlice = createSlice({
  name: 'professions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      const item = defaultItemsById[action.payload.itemId]
      if (
        !item ||
        item.type !== 'profession' ||
        item.subtype === undefined ||
        item.exp === undefined ||
        action.payload.amount <= 0
      ) {
        return
      }

      const profession = defaultProfessionsById[item.subtype]
      const progress = state.progressById[item.subtype]
      if (!profession || !progress) {
        return
      }

      state.progressById[item.subtype] = applyProfessionExpGain({
        progress,
        gainedExp: item.exp * action.payload.amount,
        baseExp: profession.baseExp,
        expConst: profession.expConst,
        maxLevel: profession.maxLevel,
      })
    })
    builder.addCase(craftUnitsCompleted, (state, action) => {
      if (action.payload.amount <= 0 || action.payload.exp <= 0) {
        return
      }

      const profession = defaultProfessionsById[action.payload.professionId]
      const progress = state.progressById[action.payload.professionId]
      if (!profession || !progress) {
        return
      }

      state.progressById[action.payload.professionId] = applyProfessionExpGain({
        progress,
        gainedExp: action.payload.exp,
        baseExp: profession.baseExp,
        expConst: profession.expConst,
        maxLevel: profession.maxLevel,
      })
    })
  },
})

export const selectProfessionProgress = (
  state: { professions: ProfessionsState },
  professionId: string,
): ProfessionProgress | undefined => state.professions.progressById[professionId]

export const selectProfessionLevel = (
  state: { professions: ProfessionsState },
  professionId: string,
): number => state.professions.progressById[professionId]?.level ?? 1

export default professionsSlice.reducer
