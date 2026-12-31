import { petLoadoutSlotCount } from '@/types/pets/petLoadoutSlotCount'

export type PetLoadout = [string | null, string | null, string | null]

export type PetLoadoutSlotIndex = 0 | 1 | 2

export function isPetLoadoutSlotIndex(value: number): value is PetLoadoutSlotIndex {
  return Number.isInteger(value) && value >= 0 && value < petLoadoutSlotCount
}