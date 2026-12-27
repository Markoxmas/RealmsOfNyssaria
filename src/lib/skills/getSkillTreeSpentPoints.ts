import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function getSkillTreeSpentPoints(ranks: SkillTreeRanks): number {
  return Object.values(ranks).reduce((total, rank) => total + rank, 0)
}
