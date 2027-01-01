import { defaultAutoUseThresholdPercent } from '@/features/settings/settingsSlice'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { PersistedState } from '@/types/persist/persistedState'
import { minimalBattleTask } from './minimalBattleTask'

export function minimalPersistedState(
  overrides?: Partial<PersistedState>,
): PersistedState {
  return {
    map: { row: 0, col: 0 },
    tasks: { items: [] },
    quests: { byId: {} },
    bosses: { lastCreditedIntervalIndexById: {} },
    shops: { byInstanceId: {} },
    skills: {
      loadout: createEmptySkillLoadout(),
      consumableLoadout: createDefaultConsumableLoadout(),
      skillTreeRanks: {},
    },
    settings: {
      autoUseHpThresholdPercent: defaultAutoUseThresholdPercent,
      autoUseResourceThresholdPercent: defaultAutoUseThresholdPercent,
    },
    ...overrides,
  }
}

export function minimalPersistedStateWithBattleTask(): PersistedState {
  return minimalPersistedState({
    tasks: { items: [minimalBattleTask()] },
    quests: {
      byId: {
        'pirate-trouble': { status: 'ongoing', killsByTargetId: { pirate: 2 } },
      },
    },
    bosses: { lastCreditedIntervalIndexById: { dragon: 10 } },
    map: { row: 1, col: 2 },
  })
}
