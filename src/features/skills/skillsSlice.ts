import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { applySkillLoadoutDrop } from '@/lib/skills/applySkillLoadoutDrop'
import type { SkillLoadoutDropTarget } from '@/lib/skills/applySkillLoadoutDrop'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { findSkillTreeNode } from '@/lib/skills/findSkillTreeNode'
import { getKnownSkillIdsFromSkillTrees } from '@/lib/skills/getKnownSkillIdsFromSkillTrees'
import { getSkillPointsUnspent } from '@/lib/skills/getSkillPointsUnspent'
import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import { replaceSkillIdInLoadout } from '@/lib/skills/replaceSkillIdInLoadout'
import type { SkillDragPayload } from '@/types/skills/skillDragPayload'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export type SkillsState = {
  loadout: SkillLoadout
  skillTreeRanks: SkillTreeRanks
}

const initialState: SkillsState = {
  loadout: createEmptySkillLoadout(),
  skillTreeRanks: {},
}

type SkillLoadoutDropPayload = {
  drag: SkillDragPayload
  target: SkillLoadoutDropTarget
}

type SkillTreeNodeLearnedPayload = {
  nodeId: string
  characterLevel: number
  bonusSkillPoints?: number
}

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    skillLoadoutDropped(state, action: PayloadAction<SkillLoadoutDropPayload>) {
      const knownSkillIds = getKnownSkillIdsFromSkillTrees(
        defaultSkillTreesConfig.skillTrees,
        state.skillTreeRanks,
      )

      if (
        action.payload.drag.source === 'catalog' &&
        !knownSkillIds.has(action.payload.drag.skillId)
      ) {
        return
      }

      state.loadout = applySkillLoadoutDrop(
        state.loadout,
        action.payload.drag,
        action.payload.target,
      )
    },
    skillLoadoutCleared(state) {
      state.loadout = createEmptySkillLoadout()
    },
    skillTreeNodeLearned(state, action: PayloadAction<SkillTreeNodeLearnedPayload>) {
      const node = findSkillTreeNode(defaultSkillTreesConfig.skillTrees, action.payload.nodeId)
      if (!node) {
        return
      }

      const unspentPoints = getSkillPointsUnspent(
        action.payload.characterLevel,
        state.skillTreeRanks,
        action.payload.bonusSkillPoints ?? 0,
      )
      if (
        !canLearnSkillTreeNode({
          node,
          ranks: state.skillTreeRanks,
          unspentPoints,
        })
      ) {
        return
      }

      state.skillTreeRanks[node.id] = getSkillTreeNodeRank(state.skillTreeRanks, node.id) + 1

      if (node.type === 'upgrade-skill') {
        state.loadout = replaceSkillIdInLoadout(
          state.loadout,
          node.replacesSkillId,
          node.grantsSkillId,
        )
      }
    },
  },
})

export const { skillLoadoutDropped, skillLoadoutCleared, skillTreeNodeLearned } =
  skillsSlice.actions

export const selectSkillLoadout = (state: { skills: SkillsState }) => state.skills.loadout
export const selectSkillTreeRanks = (state: { skills: SkillsState }) => state.skills.skillTreeRanks

export default skillsSlice.reducer
