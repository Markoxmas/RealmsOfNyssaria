import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'

/** Initial battle consumable slots (medium HP food + medium mana potion). */
export function createDefaultConsumableLoadout(): ConsumableLoadout {
  return ['food-hearty-meal', 'mana-flask', null]
}