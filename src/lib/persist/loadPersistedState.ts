import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { isPersistedState } from '@/lib/persist/isPersistedState'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { defaultItemsById } from '@/config/default/loaders/items'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { sanitizeConsumableLoadout } from '@/lib/skills/sanitizeConsumableLoadout'
import { getKnownSkillsByIdFromRanks } from '@/lib/skills/getKnownSkillsByIdFromRanks'
import { sanitizeSkillLoadout } from '@/lib/skills/sanitizeSkillLoadout'
import { sanitizeSkillTreeRanks } from '@/lib/skills/sanitizeSkillTreeRanks'
import {
  defaultAutoUseThresholdPercent,
  maxAutoUseThresholdPercent,
  minAutoUseThresholdPercent,
} from '@/features/settings/settingsSlice'
import type { PersistedState } from '@/types/persist/persistedState'

function sanitizeThresholdPercent(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return defaultAutoUseThresholdPercent
  }

  return Math.min(maxAutoUseThresholdPercent, Math.max(minAutoUseThresholdPercent, Math.round(value)))
}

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
    const consumableLoadout = state.skills?.consumableLoadout
      ? sanitizeConsumableLoadout(state.skills.consumableLoadout, defaultItemsById)
      : createDefaultConsumableLoadout()

    return {
      map: state.map,
      tasks: state.tasks,
      quests: state.quests,
      bosses: state.bosses ?? { availableAtById: {} },
      shops: state.shops ?? { byInstanceId: {} },
      skills: { loadout: skillsLoadout, consumableLoadout, skillTreeRanks },
      settings: {
        autoUseHpThresholdPercent: sanitizeThresholdPercent(
          state.settings?.autoUseHpThresholdPercent,
        ),
        autoUseResourceThresholdPercent: sanitizeThresholdPercent(
          state.settings?.autoUseResourceThresholdPercent,
        ),
      },
    }
  } catch {
    return undefined
  }
}
