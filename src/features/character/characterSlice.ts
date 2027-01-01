import { createSlice } from '@reduxjs/toolkit'
import { defaultItemsById } from '@/config/default/loaders/items'
import { characterCombatStatsRecalculated } from '@/features/character/characterCombatStatsRecalculated'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { subclassChosen } from '@/features/character/subclassChosen'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentFused } from '@/features/inventory/equipmentFused'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { characterMapLocationUpdated } from '@/features/character/characterMapLocationUpdated'
import { travelArrived } from '@/features/tasks/travelArrived'
import { applyCharacterExpGain } from '@/lib/character/applyCharacterExpGain'
import { applyCharacterWornEquipmentItem } from '@/lib/character/applyCharacterWornEquipmentItem'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { isSubclassForClass } from '@/lib/character/isSubclassForClass'
import { createEmptyCharacterRatingStatTotals } from '@/lib/character/createEmptyCharacterRatingStatTotals'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import { cloneItem } from '@/lib/items/cloneItem'
import { canEnchantEquipmentWith } from '@/lib/upgrade/canEnchantEquipmentWith'
import {
  canFuseEquipment,
  getEquipmentFusionLevel,
} from '@/lib/upgrade/getEquipmentFusionCap'
import { canInsertGemIntoEquipment } from '@/lib/upgrade/canInsertGemIntoEquipment'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import { repackEquipmentGemsAfterExtract } from '@/lib/upgrade/repackEquipmentGemsAfterExtract'
import type { Character } from '@/types/character/character'

type CharacterState = {
  character: Character
}

const initialState: CharacterState = {
  character: createInitialCharacter(),
}

const characterSlice = createSlice({
  name: 'character',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(subclassChosen, (state, action) => {
      if (state.character.subclassId !== null) {
        return
      }

      if (!isSubclassForClass(state.character.classId, action.payload)) {
        return
      }

      state.character.subclassId = action.payload
    })
    builder.addCase(equipmentEquipped, (state, action) => {
      const previousTotalHp = state.character.totalHp
      const previousTotalResource = state.character.totalResource

      state.character.equipment[action.payload.slotId] = {
        item: cloneItem(action.payload.equipmentItem) as typeof action.payload.equipmentItem,
      }

      state.character = recalculateCharacterCombatStats(state.character)

      const hpGain = state.character.totalHp - previousTotalHp
      if (hpGain > 0) {
        state.character.hp = Math.min(
          state.character.totalHp,
          state.character.hp + hpGain,
        )
      }

      const resourceGain = state.character.totalResource - previousTotalResource
      if (resourceGain > 0) {
        state.character.resource = Math.min(
          state.character.totalResource,
          state.character.resource + resourceGain,
        )
      }
    })
    builder.addCase(equipmentUnequipped, (state, action) => {
      const equipped = state.character.equipment[action.payload.slotId]
      if (!equipped || equipped.item.id !== action.payload.equipmentItem.id) {
        return
      }

      state.character.equipment[action.payload.slotId] = null
      state.character = recalculateCharacterCombatStats(state.character)
    })
    builder.addCase(equipmentGemInserted, (state, action) => {
      const { location } = action.payload
      if (location.kind !== 'equipped') {
        return
      }

      const equipped = state.character.equipment[location.slotId]
      if (
        !equipped ||
        equipped.item.type !== 'equipment' ||
        equipped.item.id !== action.payload.equipmentItemId
      ) {
        return
      }

      if (!canInsertGemIntoEquipment(equipped.item)) {
        return
      }

      const compactGems = compactEquipmentGemSockets(equipped.item.gems, equipped.item.gemSlots)
      state.character = applyCharacterWornEquipmentItem(state.character, location.slotId, {
        ...equipped.item,
        gems: [...compactGems, action.payload.gemId],
      })
    })
    builder.addCase(equipmentEnchanted, (state, action) => {
      const { location } = action.payload
      if (location.kind !== 'equipped') {
        return
      }

      const equipped = state.character.equipment[location.slotId]
      const enchantmentItem = defaultItemsById[action.payload.enchantmentId]
      if (
        !equipped ||
        equipped.item.type !== 'equipment' ||
        equipped.item.id !== action.payload.equipmentItemId ||
        !enchantmentItem ||
        enchantmentItem.type !== 'enchantment' ||
        !canEnchantEquipmentWith(equipped.item, enchantmentItem)
      ) {
        return
      }

      state.character = applyCharacterWornEquipmentItem(state.character, location.slotId, {
        ...equipped.item,
        enchantment: action.payload.enchantmentId,
      })
    })
    builder.addCase(equipmentGemExtracted, (state, action) => {
      const { location } = action.payload
      if (location.kind !== 'equipped') {
        return
      }

      const equipped = state.character.equipment[location.slotId]
      if (
        !equipped ||
        equipped.item.type !== 'equipment' ||
        equipped.item.id !== action.payload.equipmentItemId
      ) {
        return
      }

      const compactGems = compactEquipmentGemSockets(equipped.item.gems, equipped.item.gemSlots)
      if (compactGems[action.payload.gemSlotIndex] !== action.payload.gemId) {
        return
      }

      state.character = applyCharacterWornEquipmentItem(state.character, location.slotId, {
        ...equipped.item,
        gems: repackEquipmentGemsAfterExtract(equipped.item, action.payload.gemSlotIndex),
      })
    })
    builder.addCase(equipmentEnchantmentExtracted, (state, action) => {
      const { location } = action.payload
      if (location.kind !== 'equipped') {
        return
      }

      const equipped = state.character.equipment[location.slotId]
      if (
        !equipped ||
        equipped.item.type !== 'equipment' ||
        equipped.item.id !== action.payload.equipmentItemId ||
        equipped.item.enchantment !== action.payload.enchantmentId
      ) {
        return
      }

      state.character = applyCharacterWornEquipmentItem(state.character, location.slotId, {
        ...equipped.item,
        enchantment: undefined,
      })
    })
    builder.addCase(equipmentFused, (state, action) => {
      const { location } = action.payload
      if (location.kind !== 'equipped') {
        return
      }

      const equipped = state.character.equipment[location.slotId]
      if (
        !equipped ||
        equipped.item.type !== 'equipment' ||
        equipped.item.id !== action.payload.equipmentItemId ||
        !canFuseEquipment(equipped.item, defaultItemsById)
      ) {
        return
      }

      const nextFusionLevel = getEquipmentFusionLevel(equipped.item) + 1
      state.character = applyCharacterWornEquipmentItem(state.character, location.slotId, {
        ...equipped.item,
        fusionLevel: nextFusionLevel,
      })
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      if (action.payload.expAmount <= 0) {
        return
      }

      state.character = applyCharacterExpGain(state.character, action.payload.expAmount)
    })
    builder.addCase(questCompleted, (state, action) => {
      if (action.payload.exp <= 0) {
        return
      }

      state.character = applyCharacterExpGain(state.character, action.payload.exp)
    })
    builder.addCase(characterCombatStatsRecalculated, (state, action) => {
      const previousTotalHp = state.character.totalHp
      const previousTotalResource = state.character.totalResource
      state.character = recalculateCharacterCombatStats(
        state.character,
        action.payload.extraBonuses,
        action.payload.extraRatings ?? createEmptyCharacterRatingStatTotals(),
        action.payload.extraKillRewardRates,
      )

      const hpGain = state.character.totalHp - previousTotalHp
      if (hpGain > 0) {
        state.character.hp = Math.min(
          state.character.totalHp,
          state.character.hp + hpGain,
        )
      }

      const resourceGain = state.character.totalResource - previousTotalResource
      if (resourceGain > 0) {
        state.character.resource = Math.min(
          state.character.totalResource,
          state.character.resource + resourceGain,
        )
      }
    })
    builder.addCase(characterCombatSynced, (state, action) => {
      state.character.totalHp = action.payload.totalHp
      state.character.hp = Math.min(action.payload.hp, action.payload.totalHp)
      state.character.totalResource = action.payload.totalResource
      state.character.resource = Math.min(action.payload.resource, action.payload.totalResource)
    })
    builder.addCase(travelArrived, (state, action) => {
      state.character.mapLocation = action.payload.mapLocation
    })
    builder.addCase(characterMapLocationUpdated, (state, action) => {
      state.character.mapLocation = action.payload
    })
  },
})

export const selectCharacter = (state: { character: CharacterState }) => state.character.character
export const selectCharacterEquipment = (state: { character: CharacterState }) =>
  state.character.character.equipment
export const selectCharacterMapLocation = (state: { character: CharacterState }) =>
  state.character.character.mapLocation

export default characterSlice.reducer