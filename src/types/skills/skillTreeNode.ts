import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeStatBonusNode } from '@/types/skills/skillTreeStatBonusNode'
import type { SkillTreeUpgradeSkillNode } from '@/types/skills/skillTreeUpgradeSkillNode'

export type SkillTreeNode =
  | SkillTreeLearnSkillNode
  | SkillTreeUpgradeSkillNode
  | SkillTreeStatBonusNode
