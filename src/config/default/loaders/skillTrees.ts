import skillTreesYaml from '../yaml/skillTrees.yaml?raw'
import { defaultCharacterClassIds } from '@/config/default/loaders/classes'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { parseSkillTreesConfig } from '@/lib/skills/parseSkillTreesConfig'
import type { SkillTree } from '@/types/skills/skillTree'

export const defaultSkillTreesConfig = parseSkillTreesConfig(skillTreesYaml, {
  knownSkillIds: new Set(defaultSkillsConfig.skills.map((skill) => skill.id)),
  knownClassIds: defaultCharacterClassIds,
})

export const defaultSkillTreesById: Record<string, SkillTree> = Object.fromEntries(
  defaultSkillTreesConfig.skillTrees.map((tree) => [tree.id, tree]),
)
