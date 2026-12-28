import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { applySkillLoadoutDrop } from '@/lib/skills/applySkillLoadoutDrop'
import type { SkillLoadoutDropTarget } from '@/lib/skills/applySkillLoadoutDrop'
import { canLearnSkillTreeNode } from '@/lib/skills/canLearnSkillTreeNode'
import { defaultItemsById } from '@/config/default/loaders/items'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { isConsumableItemId } from '@/lib/skills/isConsumableItemId'
import { findSkillTreeNode } from '@/lib/skills/findSkillTreeNode'
import { getKnownSkillIdsFromSkillTrees } from '@/lib/skills/getKnownSkillIdsFromSkillTrees'
import { getSkillPointsUnspent } from '@/lib/skills/getSkillPointsUnspent'
import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import { replaceSkillIdInLoadout } from '@/lib/skills/replaceSkillIdInLoadout'
import type { SkillDragPayload } from '@/types/skills/skillDragPayload'
import type {
  ConsumableLoadout,
  ConsumableLoadoutSlotIndex,
} from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export type SkillsState = {
  loadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  skillTreeRanks: SkillTreeRanks
}

const initialState: SkillsState = {
  loadout: createEmptySkillLoadout(),
  consumableLoadout: createDefaultConsumableLoadout(),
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

type ConsumableLoadoutSlotEquippedPayload = {
  slotIndex: ConsumableLoadoutSlotIndex
  itemId: string
}

type ConsumableLoadoutSlotClearedPayload = {
  slotIndex: ConsumableLoadoutSlotIndex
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
    consumableLoadoutSlotEquipped(
      state,
      action: PayloadAction<ConsumableLoadoutSlotEquippedPayload>,
    ) {
      if (!isConsumableItemId(action.payload.itemId, defaultItemsById)) {
        return
      }

      state.consumableLoadout[action.payload.slotIndex] = action.payload.itemId
    },
    consumableLoadoutSlotCleared(
      state,
      action: PayloadAction<ConsumableLoadoutSlotClearedPayload>,
    ) {
      state.consumableLoadout[action.payload.slotIndex] = null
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

export const {
  skillLoadoutDropped,
  skillLoadoutCleared,
  skillTreeNodeLearned,
  consumableLoadoutSlotEquipped,
  consumableLoadoutSlotCleared,
} = skillsSlice.actions

export const selectSkillLoadout = (state: { skills: SkillsState }) => state.skills.loadout
export const selectConsumableLoadout = (state: { skills: SkillsState }) =>
  state.skills.consumableLoadout
export const selectSkillTreeRanks = (state: { skills: SkillsState }) => state.skills.skillTreeRanks

export default skillsSlice.reducer
