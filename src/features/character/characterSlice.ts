import { createSlice } from '@reduxjs/toolkit'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { applyCharacterExpGain } from '@/lib/character/applyCharacterExpGain'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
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
      state.character.equipment[action.payload.slotId] = {
        itemId: action.payload.itemId,
      }
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      if (action.payload.expAmount <= 0) {
        return
      }

      state.character = applyCharacterExpGain(state.character, action.payload.expAmount)
    })
    builder.addCase(characterCombatSynced, (state, action) => {
      state.character.hp = action.payload.hp
      state.character.totalHp = action.payload.totalHp
    })
  },
})

export const selectCharacter = (state: { character: CharacterState }) => state.character.character
export const selectCharacterEquipment = (state: { character: CharacterState }) =>
  state.character.character.equipment

export default characterSlice.reducer
