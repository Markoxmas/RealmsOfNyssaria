import { skillLoadoutSlotCount } from '@/types/skills/skillLoadoutSlotCount'

export type SkillLoadout = [
  string | null,
  string | null,
  string | null,
  string | null,
  string | null,
]

export type SkillLoadoutSlotIndex = 0 | 1 | 2 | 3 | 4

export function isSkillLoadoutSlotIndex(value: number): value is SkillLoadoutSlotIndex {
  return Number.isInteger(value) && value >= 0 && value < skillLoadoutSlotCount
}