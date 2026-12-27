import { defaultSkillsById } from '@/config/default/loaders/skills'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getKnownSkillIdsFromSkillTrees } from '@/lib/skills/getKnownSkillIdsFromSkillTrees'
import { pickSkillsById } from '@/lib/skills/pickSkillsById'
import type { Skill } from '@/types/skills/skill'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function getKnownSkillsByIdFromRanks(ranks: SkillTreeRanks): Record<string, Skill> {
  const knownIds = getKnownSkillIdsFromSkillTrees(defaultSkillTreesConfig.skillTrees, ranks)
  return pickSkillsById(defaultSkillsById, knownIds)
}
