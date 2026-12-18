import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { applySkillLoadoutDrop } from '@/lib/skills/applySkillLoadoutDrop'
import type { SkillLoadoutDropTarget } from '@/lib/skills/applySkillLoadoutDrop'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { SkillDragPayload } from '@/types/skills/skillDragPayload'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

export type SkillsState = {
  loadout: SkillLoadout
}

const initialState: SkillsState = {
  loadout: createEmptySkillLoadout(),
}

type SkillLoadoutDropPayload = {
  drag: SkillDragPayload
  target: SkillLoadoutDropTarget
}

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    skillLoadoutDropped(state, action: PayloadAction<SkillLoadoutDropPayload>) {
      state.loadout = applySkillLoadoutDrop(
        state.loadout,
        action.payload.drag,
        action.payload.target,
      )
    },
    skillLoadoutCleared(state) {
      state.loadout = createEmptySkillLoadout()
    },
  },
})

export const { skillLoadoutDropped, skillLoadoutCleared } = skillsSlice.actions

export const selectSkillLoadout = (state: { skills: SkillsState }) => state.skills.loadout

export default skillsSlice.reducer