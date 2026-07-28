import craftingYaml from '../yaml/crafting.yaml?raw'
import { defaultItemsById } from '@/config/default/loaders/items'
import { parseCraftsConfig } from '@/lib/crafting/parseCraftsConfig'
import type { Craft } from '@/types/crafting/craft'

export const defaultCraftsConfig = parseCraftsConfig(craftingYaml, defaultItemsById)

export const defaultCraftsById: Record<string, Craft> = Object.fromEntries(
  defaultCraftsConfig.crafts.map((craft) => [craft.id, craft]),
)
