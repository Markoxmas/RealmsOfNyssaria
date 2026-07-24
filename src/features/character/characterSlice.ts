import { createSlice } from '@reduxjs/toolkit'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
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
  },
})

export const selectCharacter = (state: { character: CharacterState }) => state.character.character
export const selectCharacterEquipment = (state: { character: CharacterState }) =>
  state.character.character.equipment

export default characterSlice.reducer
