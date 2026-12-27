import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { isPersistedState } from '@/lib/persist/isPersistedState'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { getKnownSkillsByIdFromRanks } from '@/lib/skills/getKnownSkillsByIdFromRanks'
import { sanitizeSkillLoadout } from '@/lib/skills/sanitizeSkillLoadout'
import { sanitizeSkillTreeRanks } from '@/lib/skills/sanitizeSkillTreeRanks'
import type { PersistedState } from '@/types/persist/persistedState'

export function loadPersistedState(): PersistedState | undefined {
  try {
    const raw = window.localStorage.getItem(persistedStateStorageKey)
    if (raw === null) {
      return undefined
    }

    const parsed: unknown = JSON.parse(raw)
    if (!isPersistedState(parsed)) {
      return undefined
    }

    const state = parsed as PersistedState & {
      bosses?: PersistedState['bosses']
      shops?: PersistedState['shops']
      skills?: PersistedState['skills']
    }

    const skillTreeRanks = sanitizeSkillTreeRanks(
      state.skills?.skillTreeRanks,
      defaultSkillTreesConfig.skillTrees,
    )
    const knownSkillsById = getKnownSkillsByIdFromRanks(skillTreeRanks)
    const skillsLoadout = state.skills
      ? sanitizeSkillLoadout(state.skills.loadout, knownSkillsById)
      : createEmptySkillLoadout()

    return {
      map: state.map,
      tasks: state.tasks,
      quests: state.quests,
      bosses: state.bosses ?? { availableAtById: {} },
      shops: state.shops ?? { byInstanceId: {} },
      skills: { loadout: skillsLoadout, skillTreeRanks },
    }
  } catch {
    return undefined
  }
}
