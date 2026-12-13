import { createSlice } from '@reduxjs/toolkit'
import { cloneItem } from '@/lib/items/cloneItem'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { applyCharacterExpGain } from '@/lib/character/applyCharacterExpGain'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import type { Character } from '@/types/character/character'

type CharacterState = {
  character: Character
}

const initialState: CharacterState = {
  character: createInitialCharacter(),
}

const characterSlice = createSlice({
  name: 'character',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(equipmentEquipped, (state, action) => {
      const previousTotalHp = state.character.totalHp

      state.character.equipment[action.payload.slotId] = {
        item: cloneItem(action.payload.equipmentItem) as typeof action.payload.equipmentItem,
      }

      state.character = recalculateCharacterCombatStats(state.character)

      const hpGain = state.character.totalHp - previousTotalHp
      if (hpGain > 0) {
        state.character.hp = Math.min(
          state.character.totalHp,
          state.character.hp + hpGain,
        )
      }
    })
    builder.addCase(equipmentUnequipped, (state, action) => {
      const equipped = state.character.equipment[action.payload.slotId]
      if (!equipped || equipped.item.id !== action.payload.equipmentItem.id) {
        return
      }

      state.character.equipment[action.payload.slotId] = null
      state.character = recalculateCharacterCombatStats(state.character)
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      if (action.payload.expAmount <= 0) {
        return
      }

      state.character = applyCharacterExpGain(state.character, action.payload.expAmount)
    })
    builder.addCase(questCompleted, (state, action) => {
      if (action.payload.exp <= 0) {
        return
      }

      state.character = applyCharacterExpGain(state.character, action.payload.exp)
    })
    builder.addCase(characterCombatSynced, (state, action) => {
      state.character.totalHp = action.payload.totalHp
      state.character.hp = Math.min(action.payload.hp, action.payload.totalHp)
    })
  },
})

export const selectCharacter = (state: { character: CharacterState }) => state.character.character
export const selectCharacterEquipment = (state: { character: CharacterState }) =>
  state.character.character.equipment

export default characterSlice.reducer