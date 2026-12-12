import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { starterInventoryEnabled } from '@/app/starterInventoryEnabled'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { addItemsToSlots } from '@/lib/inventory/addItemsToSlots'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import {
  createEmptyInventoryState,
  createStarterInventoryState,
} from '@/lib/inventory/createStarterInventoryState'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentEnchantmentExtracted } from '@/features/inventory/equipmentEnchantmentExtracted'
import { equipmentGemExtracted } from '@/features/inventory/equipmentGemExtracted'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { getEffectiveEquipmentCustomization } from '@/lib/items/getEffectiveEquipmentCustomization'
import { buildEquipmentGemSocketCustomizationAfterExtract } from '@/lib/upgrade/buildEquipmentGemSocketCustomizationAfterExtract'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import { storedEquipmentEnchantmentCustomization } from '@/lib/upgrade/storedEquipmentEnchantmentCustomization'
import { removeAmountFromSlot } from '@/lib/inventory/removeAmountFromSlot'
import { removeItemsFromSlots } from '@/lib/inventory/removeItemsFromSlots'
import type { EquipmentInstanceCustomization } from '@/types/inventory/equipmentInstanceCustomization'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventoryState = {
  slots: InventorySlot[]
  gold: number
}

type InventoryItemsAddedPayload = {
  itemId: string
  amount: number
}

const initialState: InventoryState = starterInventoryEnabled
  ? createStarterInventoryState()
  : createEmptyInventoryState()

function placeItems(
  state: InventoryState,
  itemId: string,
  amount: number,
  equipmentCustomization?: EquipmentInstanceCustomization,
) {
  const item = defaultItemsById[itemId]
  if (!item || amount <= 0) {
    return
  }

  const result = addItemsToSlots({
    slots: state.slots,
    itemId,
    amount,
    maxStack: getItemMaxStack(item),
    equipmentCustomization,
  })

  state.slots = result.slots
}

function applyEquipmentGemInserted(state: InventoryState, payload: {
  equipmentInventorySlotIndex: number
  equipmentItemId: string
  gemInventorySlotIndex: number
  gemId: string
}) {
  const equipmentSlot = state.slots[payload.equipmentInventorySlotIndex]
  if (
    !equipmentSlot ||
    equipmentSlot.itemId !== payload.equipmentItemId ||
    equipmentSlot.amount < 1
  ) {
    return
  }

  const baseItem = defaultItemsById[payload.equipmentItemId]
  if (!baseItem || baseItem.type !== 'equipment') {
    return
  }

  const effective = getEffectiveEquipmentCustomization(
    baseItem,
    equipmentSlot.equipmentCustomization,
  )
  const compactGems = compactEquipmentGemSockets(effective.gems, baseItem.gemSlots)
  if (compactGems.length >= baseItem.gemSlots) {
    return
  }

  const gemRemoval = removeAmountFromSlot({
    slots: state.slots,
    slotIndex: payload.gemInventorySlotIndex,
    itemId: payload.gemId,
    amount: 1,
  })
  if (gemRemoval.removedAmount !== 1) {
    return
  }

  state.slots = gemRemoval.slots
  const target = state.slots[payload.equipmentInventorySlotIndex]
  if (!target) {
    return
  }

  state.slots[payload.equipmentInventorySlotIndex] = {
    itemId: target.itemId,
    amount: target.amount,
    equipmentCustomization: {
      gems: [...compactGems, payload.gemId],
      enchantment: storedEquipmentEnchantmentCustomization(
        equipmentSlot.equipmentCustomization,
        effective.enchantment,
      ),
    },
  }
}

function applyEquipmentEnchanted(state: InventoryState, payload: {
  equipmentInventorySlotIndex: number
  equipmentItemId: string
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}) {
  const equipmentSlot = state.slots[payload.equipmentInventorySlotIndex]
  if (
    !equipmentSlot ||
    equipmentSlot.itemId !== payload.equipmentItemId ||
    equipmentSlot.amount < 1
  ) {
    return
  }

  const baseItem = defaultItemsById[payload.equipmentItemId]
  const enchantmentItem = defaultItemsById[payload.enchantmentId]
  if (
    !baseItem ||
    baseItem.type !== 'equipment' ||
    !enchantmentItem ||
    enchantmentItem.type !== 'enchantment' ||
    !enchantmentItem.equipment.includes(baseItem.subtype)
  ) {
    return
  }

  const effective = getEffectiveEquipmentCustomization(
    baseItem,
    equipmentSlot.equipmentCustomization,
  )
  if (effective.enchantment !== undefined) {
    return
  }

  const enchantRemoval = removeAmountFromSlot({
    slots: state.slots,
    slotIndex: payload.enchantmentInventorySlotIndex,
    itemId: payload.enchantmentId,
    amount: 1,
  })
  if (enchantRemoval.removedAmount !== 1) {
    return
  }

  state.slots = enchantRemoval.slots
  const target = state.slots[payload.equipmentInventorySlotIndex]
  if (!target) {
    return
  }

  state.slots[payload.equipmentInventorySlotIndex] = {
    itemId: target.itemId,
    amount: target.amount,
    equipmentCustomization: {
      gems: effective.gems,
      enchantment: payload.enchantmentId,
    },
  }
}

function applyEquipmentGemExtracted(
  state: InventoryState,
  payload: {
    equipmentInventorySlotIndex: number
    equipmentItemId: string
    gemSlotIndex: number
  },
) {
  const equipmentSlot = state.slots[payload.equipmentInventorySlotIndex]
  if (
    !equipmentSlot ||
    equipmentSlot.itemId !== payload.equipmentItemId ||
    equipmentSlot.amount < 1
  ) {
    return
  }

  const baseItem = defaultItemsById[payload.equipmentItemId]
  if (!baseItem || baseItem.type !== 'equipment') {
    return
  }

  const effective = getEffectiveEquipmentCustomization(
    baseItem,
    equipmentSlot.equipmentCustomization,
  )
  const gemId = effective.gems[payload.gemSlotIndex]
  const gemItem = gemId ? defaultItemsById[gemId] : undefined
  if (!gemId || !gemItem || gemItem.type !== 'gem') {
    return
  }

  placeItems(state, gemId, 1)

  const target = state.slots[payload.equipmentInventorySlotIndex]
  if (!target) {
    return
  }

  state.slots[payload.equipmentInventorySlotIndex] = {
    itemId: target.itemId,
    amount: target.amount,
    equipmentCustomization: {
      gems: buildEquipmentGemSocketCustomizationAfterExtract(
        baseItem,
        effective.gems,
        payload.gemSlotIndex,
      ),
      enchantment: storedEquipmentEnchantmentCustomization(
        equipmentSlot.equipmentCustomization,
        effective.enchantment,
      ),
    },
  }
}

function applyEquipmentEnchantmentExtracted(
  state: InventoryState,
  payload: {
    equipmentInventorySlotIndex: number
    equipmentItemId: string
  },
) {
  const equipmentSlot = state.slots[payload.equipmentInventorySlotIndex]
  if (
    !equipmentSlot ||
    equipmentSlot.itemId !== payload.equipmentItemId ||
    equipmentSlot.amount < 1
  ) {
    return
  }

  const baseItem = defaultItemsById[payload.equipmentItemId]
  if (!baseItem || baseItem.type !== 'equipment') {
    return
  }

  const effective = getEffectiveEquipmentCustomization(
    baseItem,
    equipmentSlot.equipmentCustomization,
  )
  if (effective.enchantment === undefined) {
    return
  }

  const enchantmentItem = defaultItemsById[effective.enchantment]
  if (!enchantmentItem || enchantmentItem.type !== 'enchantment') {
    return
  }

  placeItems(state, effective.enchantment, 1)

  const target = state.slots[payload.equipmentInventorySlotIndex]
  if (!target) {
    return
  }

  state.slots[payload.equipmentInventorySlotIndex] = {
    itemId: target.itemId,
    amount: target.amount,
    equipmentCustomization: {
      gems: effective.gems,
      enchantment: null,
    },
  }
}

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    inventoryItemsAdded(state, action: PayloadAction<InventoryItemsAddedPayload>) {
      placeItems(state, action.payload.itemId, action.payload.amount)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      placeItems(state, action.payload.itemId, action.payload.amount)
    })
    builder.addCase(craftUnitsCompleted, (state, action) => {
      let slots = state.slots
      for (const material of action.payload.materials) {
        const nextSlots = removeItemsFromSlots({
          slots,
          itemId: material.id,
          amount: material.amount,
        })
        if (nextSlots === null) {
          return
        }
        slots = nextSlots
      }
      state.slots = slots

      for (const output of action.payload.outputs) {
        placeItems(state, output.id, output.amount)
      }
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      for (const drop of action.payload.questItems) {
        placeItems(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(battleLootCollected, (state, action) => {
      if (action.payload.gold > 0) {
        state.gold += action.payload.gold
      }

      for (const drop of action.payload.items) {
        placeItems(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(questCompleted, (state, action) => {
      let slots = state.slots
      for (const stack of action.payload.consumedItems) {
        const nextSlots = removeItemsFromSlots({
          slots,
          itemId: stack.id,
          amount: stack.amount,
        })
        if (nextSlots === null) {
          return
        }
        slots = nextSlots
      }
      state.slots = slots

      for (const reward of action.payload.rewards) {
        placeItems(state, reward.id, reward.amount)
      }
    })
    builder.addCase(equipmentEquipped, (state, action) => {
      const { inventorySlotIndex, itemId, replacedItemId } = action.payload
      const removal = removeAmountFromSlot({
        slots: state.slots,
        slotIndex: inventorySlotIndex,
        itemId,
        amount: 1,
      })

      if (removal.removedAmount !== 1) {
        return
      }

      state.slots = removal.slots

      if (replacedItemId) {
        placeItems(state, replacedItemId, 1, action.payload.replacedEquipmentCustomization)
      }
    })
    builder.addCase(equipmentUnequipped, (state, action) => {
      placeItems(state, action.payload.itemId, 1, action.payload.equipmentCustomization)
    })
    builder.addCase(equipmentGemInserted, (state, action) => {
      applyEquipmentGemInserted(state, action.payload)
    })
    builder.addCase(equipmentEnchanted, (state, action) => {
      applyEquipmentEnchanted(state, action.payload)
    })
    builder.addCase(equipmentGemExtracted, (state, action) => {
      applyEquipmentGemExtracted(state, action.payload)
    })
    builder.addCase(equipmentEnchantmentExtracted, (state, action) => {
      applyEquipmentEnchantmentExtracted(state, action.payload)
    })
  },
})

export const { inventoryItemsAdded } = inventorySlice.actions

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots
export const selectInventorySlot = (state: { inventory: InventoryState }, index: number) =>
  state.inventory.slots[index]
export const selectInventoryGold = (state: { inventory: InventoryState }) => state.inventory.gold

export default inventorySlice.reducer
