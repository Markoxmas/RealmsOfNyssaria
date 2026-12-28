import skillTreesYaml from '../yaml/skillTrees.yaml?raw'
import {
  defaultCharacterClassIds,
  defaultClassesConfig,
  defaultSubclassKeys,
} from '@/config/default/loaders/classes'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { parseSkillTreesConfig } from '@/lib/skills/parseSkillTreesConfig'
import type { SkillTree } from '@/types/skills/skillTree'

export const defaultSkillTreesConfig = parseSkillTreesConfig(skillTreesYaml, {
  knownSkillIds: new Set(defaultSkillsConfig.skills.map((skill) => skill.id)),
  knownClassIds: defaultCharacterClassIds,
  knownSubclassKeys: defaultSubclassKeys,
})

const treeSubclassKeys = new Set(
  defaultSkillTreesConfig.skillTrees.map((tree) => `${tree.classId}:${tree.subclassId}`),
)

for (const gameClass of defaultClassesConfig.classes) {
  for (const subclass of gameClass.subclasses) {
    const key = `${gameClass.id}:${subclass.id}`
    if (!treeSubclassKeys.has(key)) {
      throw new Error(`Skill trees config is missing a tree for subclass "${subclass.id}".`)
    }
  }
}

export const defaultSkillTreesById: Record<string, SkillTree> = Object.fromEntries(
  defaultSkillTreesConfig.skillTrees.map((tree) => [tree.id, tree]),
)
