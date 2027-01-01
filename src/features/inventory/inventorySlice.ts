import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { starterInventoryEnabled } from '@/app/starterInventoryEnabled'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { questCompleted } from '@/features/quests/questCompleted'
import { shopSlotPurchased } from '@/features/shops/shopsSlice'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { consumableInventorySynced } from '@/features/tasks/consumableInventorySynced'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { deferredCombatLootGranted } from '@/features/tasks/deferredCombatLootGranted'
import { chestOpened } from '@/features/inventory/chestOpened'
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
import { equipmentFused } from '@/features/inventory/equipmentFused'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { cloneItem } from '@/lib/items/cloneItem'
import { instantiateItemFromTemplate } from '@/lib/items/instantiateItemFromTemplate'
import { canFuseDonorIntoKeeperEquipment } from '@/lib/upgrade/canFuseDonorIntoKeeperEquipment'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'
import { getEquipmentFusionLevel } from '@/lib/upgrade/getEquipmentFusionCap'
import { repackEquipmentGemsAfterExtract } from '@/lib/upgrade/repackEquipmentGemsAfterExtract'
import { removeAmountFromSlot } from '@/lib/inventory/removeAmountFromSlot'
import { removeItemsFromSlots } from '@/lib/inventory/removeItemsFromSlots'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItem, Item } from '@/types/items/item'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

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

function placeItemTemplate(state: InventoryState, itemId: string, amount: number) {
  const item = instantiateItemFromTemplate(itemId, defaultItemsById)
  if (!item || amount <= 0) {
    return
  }

  const result = addItemsToSlots({
    slots: state.slots,
    item,
    amount,
    maxStack: getItemMaxStack(item),
  })

  state.slots = result.slots
}

function placeRuntimeItem(state: InventoryState, item: Item, amount: number) {
  if (amount <= 0) {
    return
  }

  const result = addItemsToSlots({
    slots: state.slots,
    item: cloneItem(item),
    amount,
    maxStack: getItemMaxStack(item),
  })

  state.slots = result.slots
}

function updateEquipmentSlotItem(
  slots: InventorySlot[],
  slotIndex: number,
  nextItem: EquipmentItem,
): InventorySlot[] {
  const current = slots[slotIndex]
  if (!current || current.amount < 1) {
    return slots
  }

  return slots.map((slot, index) =>
    index === slotIndex ? { item: cloneItem(nextItem), amount: current.amount } : slot,
  )
}

function applyEquipmentGemInserted(state: InventoryState, payload: {
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  gemInventorySlotIndex: number
  gemId: string
}) {
  if (payload.location.kind === 'inventory') {
    const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
    if (
      !equipmentSlot ||
      equipmentSlot.item.id !== payload.equipmentItemId ||
      equipmentSlot.amount < 1 ||
      equipmentSlot.item.type !== 'equipment'
    ) {
      return
    }

    const equipmentItem = equipmentSlot.item
    const compactGems = compactEquipmentGemSockets(equipmentItem.gems, equipmentItem.gemSlots)
    if (compactGems.length >= equipmentItem.gemSlots) {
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

    state.slots = updateEquipmentSlotItem(gemRemoval.slots, payload.location.inventorySlotIndex, {
      ...equipmentItem,
      gems: [...compactGems, payload.gemId],
    })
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
}

function applyEquipmentEnchanted(state: InventoryState, payload: {
  location: UpgradeEquipmentLocation
  equipmentItemId: string
  enchantmentInventorySlotIndex: number
  enchantmentId: string
}) {
  const enchantmentItem = defaultItemsById[payload.enchantmentId]
  if (!enchantmentItem || enchantmentItem.type !== 'enchantment') {
    return
  }

  if (payload.location.kind === 'inventory') {
    const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
    if (
      !equipmentSlot ||
      equipmentSlot.item.id !== payload.equipmentItemId ||
      equipmentSlot.amount < 1 ||
      equipmentSlot.item.type !== 'equipment' ||
      !enchantmentItem.equipment.includes(equipmentSlot.item.subtype) ||
      equipmentSlot.item.enchantment !== undefined
    ) {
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

    state.slots = updateEquipmentSlotItem(
      enchantRemoval.slots,
      payload.location.inventorySlotIndex,
      {
        ...equipmentSlot.item,
        enchantment: payload.enchantmentId,
      },
    )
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
}

function applyEquipmentGemExtracted(
  state: InventoryState,
  payload: {
    location: UpgradeEquipmentLocation
    equipmentItemId: string
    gemSlotIndex: number
    gemId: string
  },
) {
  const gemItem = defaultItemsById[payload.gemId]
  if (!gemItem || gemItem.type !== 'gem') {
    return
  }

  if (payload.location.kind === 'inventory') {
    const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
    if (
      !equipmentSlot ||
      equipmentSlot.item.id !== payload.equipmentItemId ||
      equipmentSlot.amount < 1 ||
      equipmentSlot.item.type !== 'equipment'
    ) {
      return
    }

    const equipmentItem = equipmentSlot.item
    const compactGems = compactEquipmentGemSockets(equipmentItem.gems, equipmentItem.gemSlots)
    if (compactGems[payload.gemSlotIndex] !== payload.gemId) {
      return
    }

    placeItemTemplate(state, payload.gemId, 1)

    state.slots = updateEquipmentSlotItem(state.slots, payload.location.inventorySlotIndex, {
      ...equipmentItem,
      gems: repackEquipmentGemsAfterExtract(equipmentItem, payload.gemSlotIndex),
    })
    return
  }

  placeItemTemplate(state, payload.gemId, 1)
}

function applyEquipmentEnchantmentExtracted(
  state: InventoryState,
  payload: {
    location: UpgradeEquipmentLocation
    equipmentItemId: string
    enchantmentId: string
  },
) {
  const enchantmentItem = defaultItemsById[payload.enchantmentId]
  if (!enchantmentItem || enchantmentItem.type !== 'enchantment') {
    return
  }

  if (payload.location.kind === 'inventory') {
    const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
    if (
      !equipmentSlot ||
      equipmentSlot.item.id !== payload.equipmentItemId ||
      equipmentSlot.amount < 1 ||
      equipmentSlot.item.type !== 'equipment' ||
      equipmentSlot.item.enchantment !== payload.enchantmentId
    ) {
      return
    }

    placeItemTemplate(state, payload.enchantmentId, 1)

    state.slots = updateEquipmentSlotItem(state.slots, payload.location.inventorySlotIndex, {
      ...equipmentSlot.item,
      enchantment: undefined,
    })
    return
  }

  placeItemTemplate(state, payload.enchantmentId, 1)
}

function applyEquipmentFused(
  state: InventoryState,
  payload: {
    location: UpgradeEquipmentLocation
    equipmentItemId: string
    donorInventorySlotIndex: number
    donorItemId: string
  },
) {
  const donorSlot = state.slots[payload.donorInventorySlotIndex]
  if (
    !donorSlot ||
    donorSlot.item.id !== payload.donorItemId ||
    donorSlot.amount < 1 ||
    donorSlot.item.type !== 'equipment'
  ) {
    return
  }

  if (payload.location.kind === 'inventory') {
    const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
    if (
      !equipmentSlot ||
      equipmentSlot.item.id !== payload.equipmentItemId ||
      equipmentSlot.amount < 1 ||
      equipmentSlot.item.type !== 'equipment' ||
      !canFuseDonorIntoKeeperEquipment({
        keeper: equipmentSlot.item,
        donor: donorSlot.item,
        keeperLocation: payload.location,
        donorInventorySlotIndex: payload.donorInventorySlotIndex,
        itemsById: defaultItemsById,
      })
    ) {
      return
    }
  } else if (donorSlot.item.id !== payload.equipmentItemId) {
    return
  }

  const donorRemoval = removeAmountFromSlot({
    slots: state.slots,
    slotIndex: payload.donorInventorySlotIndex,
    itemId: payload.donorItemId,
    amount: 1,
  })
  if (donorRemoval.removedAmount !== 1) {
    return
  }

  state.slots = donorRemoval.slots

  if (payload.location.kind !== 'inventory') {
    return
  }

  const equipmentSlot = state.slots[payload.location.inventorySlotIndex]
  if (
    !equipmentSlot ||
    equipmentSlot.item.id !== payload.equipmentItemId ||
    equipmentSlot.amount < 1 ||
    equipmentSlot.item.type !== 'equipment'
  ) {
    return
  }

  const nextFusionLevel = getEquipmentFusionLevel(equipmentSlot.item) + 1
  state.slots = updateEquipmentSlotItem(state.slots, payload.location.inventorySlotIndex, {
    ...equipmentSlot.item,
    fusionLevel: nextFusionLevel,
  })
}

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    inventoryItemsAdded(state, action: PayloadAction<InventoryItemsAddedPayload>) {
      placeItemTemplate(state, action.payload.itemId, action.payload.amount)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(gatherUnitsCompleted, (state, action) => {
      placeItemTemplate(state, action.payload.itemId, action.payload.amount)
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
        placeItemTemplate(state, output.id, output.amount)
      }
    })
    builder.addCase(battleKillsCompleted, (state, action) => {
      for (const drop of action.payload.questItems) {
        placeItemTemplate(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(consumableInventorySynced, (state, action) => {
      for (const [itemId, amount] of Object.entries(action.payload.usesByItemId)) {
        if (amount <= 0) {
          continue
        }

        const nextSlots = removeItemsFromSlots({
          slots: state.slots,
          itemId,
          amount,
        })
        if (nextSlots !== null) {
          state.slots = nextSlots
        }
      }
    })
    builder.addCase(battleLootCollected, (state, action) => {
      if (action.payload.gold > 0) {
        state.gold += action.payload.gold
      }

      for (const drop of action.payload.items) {
        placeItemTemplate(state, drop.itemId, drop.amount)
      }
    })
    builder.addCase(deferredCombatLootGranted, (state, action) => {
      if (action.payload.gold > 0) {
        state.gold += action.payload.gold
      }

      for (const drop of action.payload.items) {
        placeItemTemplate(state, drop.itemId, drop.amount)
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
        placeItemTemplate(state, reward.id, reward.amount)
      }
    })
    builder.addCase(equipmentEquipped, (state, action) => {
      const { inventorySlotIndex, equipmentItem, replacedItem } = action.payload
      const removal = removeAmountFromSlot({
        slots: state.slots,
        slotIndex: inventorySlotIndex,
        itemId: equipmentItem.id,
        amount: 1,
      })

      if (removal.removedAmount !== 1) {
        return
      }

      state.slots = removal.slots

      if (replacedItem) {
        placeRuntimeItem(state, replacedItem, 1)
      }
    })
    builder.addCase(equipmentUnequipped, (state, action) => {
      placeRuntimeItem(state, action.payload.equipmentItem, 1)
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
    builder.addCase(equipmentFused, (state, action) => {
      applyEquipmentFused(state, action.payload)
    })
    builder.addCase(chestOpened, (state, action) => {
      const removal = removeAmountFromSlot({
        slots: state.slots,
        slotIndex: action.payload.inventorySlotIndex,
        itemId: action.payload.chestItemId,
        amount: 1,
      })

      if (removal.removedAmount !== 1) {
        return
      }

      state.slots = removal.slots

      for (const grant of action.payload.grants) {
        if (grant.kind === 'gold') {
          state.gold += grant.amount
          continue
        }

        placeItemTemplate(state, grant.itemId, grant.amount)
      }
    })
    builder.addCase(shopSlotPurchased, (state, action) => {
      if (action.payload.amount < 1 || state.gold < action.payload.goldCost) {
        return
      }

      const item = instantiateItemFromTemplate(action.payload.itemId, defaultItemsById)
      if (!item) {
        return
      }

      const result = addItemsToSlots({
        slots: state.slots,
        item,
        amount: action.payload.amount,
        maxStack: getItemMaxStack(item),
      })
      if (result.addedAmount !== action.payload.amount) {
        return
      }

      state.gold -= action.payload.goldCost
      state.slots = result.slots
    })
  },
})

export const { inventoryItemsAdded } = inventorySlice.actions

export const selectInventorySlots = (state: { inventory: InventoryState }) => state.inventory.slots
export const selectInventorySlot = (state: { inventory: InventoryState }, index: number) =>
  state.inventory.slots[index]
export const selectInventoryGold = (state: { inventory: InventoryState }) => state.inventory.gold

export default inventorySlice.reducer