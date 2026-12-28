import { createAction } from '@reduxjs/toolkit'

/** Fired when live battle progress should update character HP on the sheet. */
export const characterCombatSynced = createAction<{
  hp: number
  totalHp: number
  resource: number
  totalResource: number
}>('character/characterCombatSynced')
