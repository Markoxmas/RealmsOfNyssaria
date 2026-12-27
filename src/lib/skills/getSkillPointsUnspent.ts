import { getSkillTreeSpentPoints } from '@/lib/skills/getSkillTreeSpentPoints'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

/** One skill point per character level, including level 1. */
export function getSkillPointsUnspent(characterLevel: number, ranks: SkillTreeRanks): number {
  return Math.max(0, characterLevel - getSkillTreeSpentPoints(ranks))
}
