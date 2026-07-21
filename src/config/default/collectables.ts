import collectablesYaml from './collectables.yaml?raw'
import { defaultProfessionsConfig } from './professions'
import { parseCollectablesConfig } from '@/lib/professions/parseCollectablesConfig'
import type { CollectableItem } from '@/types/professions/collectableItem'

export const defaultCollectablesConfig = parseCollectablesConfig(
  collectablesYaml,
  new Set(defaultProfessionsConfig.professions.map((profession) => profession.id)),
)

export const defaultCollectablesById: Record<string, CollectableItem> =
  Object.fromEntries(defaultCollectablesConfig.items.map((item) => [item.id, item]))
