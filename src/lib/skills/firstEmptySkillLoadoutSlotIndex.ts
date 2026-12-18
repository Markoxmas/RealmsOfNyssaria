import { skillLoadoutSlotCount } from '@/lib/skills/skillLoadoutSlotCount'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

export function firstEmptySkillLoadoutSlotIndex(loadout: SkillLoadout): number | null {
  for (let index = 0; index < skillLoadoutSlotCount; index += 1) {
    if (loadout[index] === null) {
      return index
    }
  }
  return null
}