import { combineReducers, createSlice } from '@reduxjs/toolkit'
import mapBuilderReducer from '@/dev/features/mapBuilder/mapBuilderSlice'
import achievementsReducer from '@/features/achievements/achievementsSlice'
import bossesReducer from '@/features/bosses/bossesSlice'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import mapReducer from '@/features/map/mapSlice'
import mountsReducer from '@/features/mounts/mountsSlice'
import petsReducer from '@/features/pets/petsSlice'
import professionsReducer from '@/features/professions/professionsSlice'
import reputationReducer from '@/features/reputation/reputationSlice'
import questsReducer from '@/features/quests/questsSlice'
import shopsReducer from '@/features/shops/shopsSlice'
import settingsReducer from '@/features/settings/settingsSlice'
import skillsReducer from '@/features/skills/skillsSlice'
import tasksReducer from '@/features/tasks/tasksSlice'
import upgradeReducer from '@/features/upgrade/upgradeSlice'

const appSlice = createSlice({
  name: 'app',
  initialState: {},
  reducers: {},
})

export const rootReducer = combineReducers({
  app: appSlice.reducer,
  achievements: achievementsReducer,
  bosses: bossesReducer,
  character: characterReducer,
  inventory: inventoryReducer,
  map: mapReducer,
  mounts: mountsReducer,
  pets: petsReducer,
  mapBuilder: mapBuilderReducer,
  professions: professionsReducer,
  reputation: reputationReducer,
  quests: questsReducer,
  shops: shopsReducer,
  settings: settingsReducer,
  skills: skillsReducer,
  tasks: tasksReducer,
  upgrade: upgradeReducer,
})

export type RootState = ReturnType<typeof rootReducer>
