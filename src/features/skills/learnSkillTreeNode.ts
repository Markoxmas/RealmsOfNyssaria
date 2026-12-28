import type { AppThunk } from '@/app/store'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getStarterSkillPointBonus } from '@/features/skills/getStarterSkillPointBonus'
import { skillTreeNodeLearned } from '@/features/skills/skillsSlice'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import { findSkillTreeNode } from '@/lib/skills/findSkillTreeNode'
import { getSkillPointsUnspent } from '@/lib/skills/getSkillPointsUnspent'
import { getSkillTreeForSubclass } from '@/lib/skills/getSkillTreeForSubclass'

/** Spends one skill point to learn a tree node when prerequisites and points allow. */
export function learnSkillTreeNode(nodeId: string): AppThunk {
  return (dispatch, getState) => {
    const state = getState()
    const character = state.character.character
    if (!character.subclassId) {
      return
    }

    const tree = getSkillTreeForSubclass(
      defaultSkillTreesConfig.skillTrees,
      character.classId,
      character.subclassId,
    )
    if (!tree) {
      return
    }

    const node = findSkillTreeNode([tree], nodeId)
    if (!node) {
      return
    }

    const ranks = state.skills.skillTreeRanks
    const bonusSkillPoints = getStarterSkillPointBonus()
    const unspentPoints = getSkillPointsUnspent(character.level, ranks, bonusSkillPoints)
    if (!canLearnSkillTreeNode({ node, ranks, unspentPoints })) {
      return
    }

    dispatch(
      skillTreeNodeLearned({
        nodeId,
        characterLevel: character.level,
        bonusSkillPoints,
      }),
    )
  }
}
