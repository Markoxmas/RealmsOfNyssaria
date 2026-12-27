import { getSkillTreeSpentPoints } from '@/lib/skills/getSkillTreeSpentPoints'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

/** One skill point per character level, including level 1, plus any testing bonus. */
export function getSkillPointsUnspent(
  characterLevel: number,
  ranks: SkillTreeRanks,
  bonusPoints = 0,
): number {
  return Math.max(0, characterLevel + bonusPoints - getSkillTreeSpentPoints(ranks))
}
