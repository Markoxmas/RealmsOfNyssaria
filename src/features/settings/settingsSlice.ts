import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export const defaultAutoUseThresholdPercent = 20
export const minAutoUseThresholdPercent = 1
export const maxAutoUseThresholdPercent = 100

export type SettingsState = {
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
}

function clampThresholdPercent(value: number): number {
  return Math.min(
    maxAutoUseThresholdPercent,
    Math.max(minAutoUseThresholdPercent, Math.round(value)),
  )
}

const initialState: SettingsState = {
  autoUseHpThresholdPercent: defaultAutoUseThresholdPercent,
  autoUseResourceThresholdPercent: defaultAutoUseThresholdPercent,
}

type AutoUseThresholdsSavedPayload = {
  autoUseHpThresholdPercent: number
  autoUseResourceThresholdPercent: number
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    autoUseThresholdsSaved(state, action: PayloadAction<AutoUseThresholdsSavedPayload>) {
      state.autoUseHpThresholdPercent = clampThresholdPercent(
        action.payload.autoUseHpThresholdPercent,
      )
      state.autoUseResourceThresholdPercent = clampThresholdPercent(
        action.payload.autoUseResourceThresholdPercent,
      )
    },
  },
})

export const { autoUseThresholdsSaved } = settingsSlice.actions

export const selectAutoUseHpThresholdPercent = (state: { settings: SettingsState }) =>
  state.settings.autoUseHpThresholdPercent
export const selectAutoUseResourceThresholdPercent = (state: { settings: SettingsState }) =>
  state.settings.autoUseResourceThresholdPercent

export default settingsSlice.reducer