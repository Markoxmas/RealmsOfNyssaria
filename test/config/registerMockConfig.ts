import { vi } from 'vitest'
import { buildTestConfigLoaders } from './buildTestConfigLoaders'

type TestConfigLoaders = ReturnType<typeof buildTestConfigLoaders>

let cachedTestConfig: TestConfigLoaders | undefined

function getTestConfig(): TestConfigLoaders {
  if (cachedTestConfig === undefined) {
    cachedTestConfig = buildTestConfigLoaders()
  }
  return cachedTestConfig
}

vi.mock('@/config/default/loaders/items', () => ({
  get defaultItemsConfig() {
    return getTestConfig().defaultItemsConfig
  },
  get defaultItemsById() {
    return getTestConfig().defaultItemsById
  },
}))

vi.mock('@/config/default/loaders/crafting', () => ({
  get defaultCraftsConfig() {
    return getTestConfig().defaultCraftsConfig
  },
  get defaultCraftsById() {
    return getTestConfig().defaultCraftsById
  },
}))

vi.mock('@/config/default/loaders/professions', () => ({
  get defaultProfessionsConfig() {
    return getTestConfig().defaultProfessionsConfig
  },
  get defaultProfessionsById() {
    return getTestConfig().defaultProfessionsById
  },
}))

vi.mock('@/config/default/loaders/monsters', () => ({
  get defaultMonstersConfig() {
    return getTestConfig().defaultMonstersConfig
  },
  get defaultMonstersById() {
    return getTestConfig().defaultMonstersById
  },
}))

vi.mock('@/config/default/loaders/quests', () => ({
  get defaultQuestsConfig() {
    return getTestConfig().defaultQuestsConfig
  },
  get defaultQuestsById() {
    return getTestConfig().defaultQuestsById
  },
}))

vi.mock('@/config/default/loaders/chests', () => ({
  get defaultChestsConfig() {
    return getTestConfig().defaultChestsConfig
  },
  get defaultChestsByItemId() {
    return getTestConfig().defaultChestsByItemId
  },
}))
