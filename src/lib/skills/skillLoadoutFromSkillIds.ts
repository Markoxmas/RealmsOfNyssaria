import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import { skillLoadoutSlotCount } from '@/types/skills/skillLoadoutSlotCount'

/** Packs up to five skill ids into priority slots (index 0 first). */
export function skillLoadoutFromSkillIds(skillIds: readonly string[] | undefined): SkillLoadout {
  const loadout = createEmptySkillLoadout()
  if (!skillIds) {
    return loadout
  }

  const limit = Math.min(skillLoadoutSlotCount, skillIds.length)
  for (let index = 0; index < limit; index += 1) {
    loadout[index as 0 | 1 | 2 | 3 | 4] = skillIds[index] ?? null
  }

  return loadout
}
