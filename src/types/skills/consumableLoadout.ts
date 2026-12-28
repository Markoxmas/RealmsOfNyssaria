import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'

export type ConsumableLoadout = [string | null, string | null, string | null]

export type ConsumableLoadoutSlotIndex = 0 | 1 | 2

export function isConsumableLoadoutSlotIndex(
  value: number,
): value is ConsumableLoadoutSlotIndex {
  return Number.isInteger(value) && value >= 0 && value < consumableLoadoutSlotCount
}