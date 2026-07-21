import { createSlice } from '@reduxjs/toolkit'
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
    speed: 1000,
  },
}

const characterSlice = createSlice({
  name: 'character',
  initialState,
  reducers: {},
})

export const selectCharacter = (state: { character: CharacterState }) => state.character.character

export default characterSlice.reducer
