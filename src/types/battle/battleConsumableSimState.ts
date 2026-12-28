import type { ConsumableResourceId } from '@/types/items/consumableResourceId'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'

/** Mutable consumable stock and cooldowns while a combat task sim runs. */
export type BattleConsumableSimState = {
  loadout: ConsumableLoadout
  stockByItemId: Record<string, number>
  readyAtByItemId: Record<string, number>
  hpThresholdPercent: number
  resourceThresholdPercent: number
  classResourceId: ConsumableResourceId
  nextCheckAt: number | null
}