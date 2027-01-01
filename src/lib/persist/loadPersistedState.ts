import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { isPersistedState } from '@/lib/persist/isPersistedState'
import { persistedStateStorageKey } from '@/lib/persist/persistedStateStorageKey'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMountsConfig } from '@/config/default/loaders/mounts'
import { defaultPetsById, defaultPetsConfig } from '@/config/default/loaders/pets'
import { sanitizeOwnedMountIds } from '@/lib/mounts/sanitizeOwnedMountIds'
import { sanitizeActiveCollectTasks } from '@/lib/pets/sanitizeActiveCollectTasks'
import { sanitizeActivePetBuffAbilityKeys } from '@/lib/pets/sanitizeActivePetBuffAbilityKeys'
import { sanitizePendingCollectLoot } from '@/lib/pets/sanitizePendingCollectLoot'
import { sanitizeBossesState } from '@/lib/bosses/sanitizeBossesState'
import { sanitizePersistedAchievements } from '@/lib/persist/sanitizePersistedAchievements'
import { sanitizePersistedReputation } from '@/lib/persist/sanitizePersistedReputation'
import { sanitizeOwnedPetIds } from '@/lib/pets/sanitizeOwnedPetIds'
import { sanitizePetLoadout } from '@/lib/pets/sanitizePetLoadout'
import { migratePersistedWingsEquipmentSlot } from '@/lib/persist/migratePersistedWingsEquipmentSlot'
import { sanitizePersistedCharacter } from '@/lib/persist/sanitizePersistedCharacter'
import { sanitizePersistedInventory } from '@/lib/persist/sanitizePersistedInventory'
import { sanitizePersistedProfessions } from '@/lib/persist/sanitizePersistedProfessions'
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

    const parsed: unknown = migratePersistedWingsEquipmentSlot(JSON.parse(raw))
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

    const character = state.character ? sanitizePersistedCharacter(state.character) : undefined
    const inventory = state.inventory ? sanitizePersistedInventory(state.inventory) : undefined
    const professions = state.professions
      ? sanitizePersistedProfessions(state.professions)
      : undefined

    const knownMountIds = new Set(defaultMountsConfig.mounts.map((mount) => mount.id))
    const mounts =
      state.mounts !== undefined
        ? {
            ownedMountIds: sanitizeOwnedMountIds(state.mounts.ownedMountIds, knownMountIds),
          }
        : undefined

    const knownPetIds = new Set(defaultPetsConfig.pets.map((pet) => pet.id))
    const pets =
      state.pets !== undefined
        ? (() => {
            const loadout = sanitizePetLoadout(state.pets.loadout, defaultPetsById)
            return {
              ownedPetIds: sanitizeOwnedPetIds(state.pets.ownedPetIds, knownPetIds),
              loadout,
              activeBuffAbilityKeys: sanitizeActivePetBuffAbilityKeys(
                state.pets.activeBuffAbilityKeys,
                loadout,
                defaultPetsById,
              ),
              activeCollectTasksByPetId: sanitizeActiveCollectTasks(
                state.pets.activeCollectTasksByPetId,
                loadout,
                defaultPetsById,
              ),
              pendingCollectLoot: sanitizePendingCollectLoot(state.pets.pendingCollectLoot),
            }
          })()
        : undefined

    const achievements =
      state.achievements !== undefined
        ? sanitizePersistedAchievements(state.achievements)
        : undefined

    const reputation =
      state.reputation !== undefined ? sanitizePersistedReputation(state.reputation) : undefined

    return {
      ...(state.schemaVersion !== undefined ? { schemaVersion: state.schemaVersion } : {}),
      map: state.map,
      ...(character ? { character } : {}),
      ...(inventory ? { inventory } : {}),
      ...(professions ? { professions } : {}),
      tasks: state.tasks,
      quests: state.quests,
      bosses: sanitizeBossesState(state.bosses),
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
      ...(mounts !== undefined ? { mounts } : {}),
      ...(pets !== undefined ? { pets } : {}),
      ...(achievements !== undefined ? { achievements } : {}),
      ...(reputation !== undefined ? { reputation } : {}),
    }
  } catch {
    return undefined
  }
}
