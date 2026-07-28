import craftingYaml from '../yaml/crafting.yaml?raw'
import { defaultItemsById } from '@/config/default/loaders/items'
import { parseCraftsConfig } from '@/lib/professions/parseCraftsConfig'
import type { Craft } from '@/types/professions/craft'

export const defaultCraftsConfig = parseCraftsConfig(craftingYaml, defaultItemsById)

export const defaultCraftsById: Record<string, Craft> = Object.fromEntries(
  defaultCraftsConfig.crafts.map((craft) => [craft.id, craft]),
)
