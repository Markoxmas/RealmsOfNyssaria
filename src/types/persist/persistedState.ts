import type { BossesState } from '@/types/bosses/bossesState'
import type { QuestEntry } from '@/types/quests/questEntry'
import type { ShopsState } from '@/types/shops/shopsState'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'
import type { TaskItem } from '@/types/tasks/taskItem'

/** Slices written to and restored from localStorage when persistence is enabled. */
export type PersistedState = {
  map: {
    row: number
    col: number
  }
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
}
