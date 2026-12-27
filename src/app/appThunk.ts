import type { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit'
import type { RootState } from '@/app/rootReducer'

export type AppDispatch = ThunkDispatch<RootState, unknown, UnknownAction>

export type AppThunk<ReturnType = void> = (
  dispatch: AppDispatch,
  getState: () => RootState,
) => ReturnType
