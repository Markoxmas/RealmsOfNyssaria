import { createSlice } from '@reduxjs/toolkit'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import type { Character } from '@/types/character/character'

type CharacterState = {
  character: Character
}

const initialState: CharacterState = {
  character: {
    name: 'Nyssario',
    level: 1,
    hp: 100,
    totalHp: 100,
    atk: 10,
    lowAtk: 0.8,
    highAtk: 1.2,
    speed: 800,
    equipment: createEmptyEquipment(),
  },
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
