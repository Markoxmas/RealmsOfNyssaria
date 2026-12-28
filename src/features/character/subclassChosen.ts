import { createAction } from '@reduxjs/toolkit'
import type { CharacterSubclassId } from '@/types/character/characterSubclassId'

/** Fired when the player picks a subclass on the Skills page. */
export const subclassChosen = createAction<CharacterSubclassId>('character/subclassChosen')
