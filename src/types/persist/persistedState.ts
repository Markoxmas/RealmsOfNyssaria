import type { Character } from '@/types/character/character'
import type { BossesState } from '@/types/bosses/bossesState'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { QuestEntry } from '@/types/quests/questEntry'
import type { ProfessionProgress } from '@/types/professions/professionProgress'
import type { ShopsState } from '@/types/shops/shopsState'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'
import type { MountsState } from '@/types/mounts/mountsState'
import type { AchievementsState } from '@/types/achievements/achievementsState'
import type { ReputationState } from '@/types/reputation/reputationState'
import type { PetsState } from '@/types/pets/petsState'
import type { TaskItem } from '@/types/tasks/taskItem'

export const persistedSchemaVersion = 1

export type PersistedCharacterState = {
  character: Character
}

export type PersistedInventoryState = {
  gold: number
  slots: InventorySlot[]
}

export type PersistedProfessionsState = {
  progressById: Record<string, ProfessionProgress>
}

/** Slices written to and restored from localStorage when persistence is enabled. */
export type PersistedState = {
  schemaVersion?: number
  map: {
    row: number
    col: number
  }
  character?: PersistedCharacterState
  inventory?: PersistedInventoryState
  professions?: PersistedProfessionsState
  tasks: {
    items: TaskItem[]
    combatProfileFingerprint?: string
  }
  quests: {
    byId: Record<string, QuestEntry>
  }
  bosses: BossesState
  shops: ShopsState
  skills: {
    loadout: SkillLoadout
    consumableLoadout: ConsumableLoadout
    skillTreeRanks: SkillTreeRanks
  }
  settings: {
    autoUseHpThresholdPercent: number
    autoUseResourceThresholdPercent: number
  }
  mounts?: MountsState
  pets?: PetsState
  achievements?: AchievementsState
  reputation?: ReputationState
}
