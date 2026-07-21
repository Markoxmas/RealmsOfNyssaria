import collectablesYaml from './collectables.yaml?raw'
import { parseCollectablesConfig } from '@/lib/parseCollectablesConfig'
import type { CollectableItem } from '@/types/collectableItem'

export const defaultCollectablesConfig = parseCollectablesConfig(collectablesYaml)

export const defaultCollectablesById: Record<string, CollectableItem> =
  Object.fromEntries(defaultCollectablesConfig.items.map((item) => [item.id, item]))
