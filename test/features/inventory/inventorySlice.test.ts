import { describe, expect, it } from 'vitest'
import inventoryReducer, {
  inventoryItemsAdded,
  selectInventoryGold,
  selectInventorySlots,
} from '@/features/inventory/inventorySlice'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { shopSlotPurchased } from '@/features/shops/shopsSlice'
import { battleLootCollected } from '@/features/tasks/battleLootCollected'
import { craftUnitsCompleted } from '@/features/tasks/craftUnitsCompleted'
import { chestOpened } from '@/features/inventory/chestOpened'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import { testEquippedSlot } from '../../helpers/inventoryTestFixtures'

type InventoryState = {
  slots: InventorySlot[]
  gold: number
}

function emptyInventoryState(): InventoryState {
  return {
    slots: Array.from({ length: inventorySlotCount }, () => null),
    gold: 0,
  }
}

function itemAmountInSlots(slots: InventorySlot[], itemId: string): number {
  return slots.reduce(
    (total, slot) => (slot?.item.id === itemId ? total + slot.amount : total),
    0,
  )
}

function occupiedSlotCount(slots: InventorySlot[]): number {
  return slots.filter((slot) => slot !== null).length
}

describe('inventoryReducer', () => {
  describe('inventoryItemsAdded', () => {
    it('adds multiple different items into inventory slots', () => {
      let state = emptyInventoryState()

      state = inventoryReducer(
        state,
        inventoryItemsAdded({ itemId: 'palm-log', amount: 5 }),
      )
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(5)
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
      expect(occupiedSlotCount(state.slots)).toBe(2)
    })

    it('stacks stackable items and places unstackable gear in separate slots', () => {
      let state = emptyInventoryState()

      state = inventoryReducer(
        state,
        inventoryItemsAdded({ itemId: 'palm-log', amount: 12 }),
      )
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'ring', amount: 1 }))
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(12)
      expect(state.slots.filter((slot) => slot?.item.id === 'palm-log')).toHaveLength(1)
      expect(itemAmountInSlots(state.slots, 'ring')).toBe(1)
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
      expect(occupiedSlotCount(state.slots)).toBe(3)
    })

    it('splits stackable items across slots when a single stack would exceed maxStack', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'palm-log', amount: 9998 }))

      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'palm-log', amount: 5 }))

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(10003)
      expect(state.slots[0]).toMatchObject({ amount: 9999, item: { id: 'palm-log' } })
      expect(state.slots[1]).toMatchObject({ amount: 4, item: { id: 'palm-log' } })
    })

    it('does not add items when every inventory slot is already occupied', () => {
      let state = emptyInventoryState()

      for (let index = 0; index < inventorySlotCount; index += 1) {
        state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))
      }

      expect(occupiedSlotCount(state.slots)).toBe(inventorySlotCount)

      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'palm-log', amount: 10 }))

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(0)
      expect(occupiedSlotCount(state.slots)).toBe(inventorySlotCount)
    })
  })

  describe('gatherUnitsCompleted', () => {
    it('adds gathered items to inventory', () => {
      const state = inventoryReducer(
        emptyInventoryState(),
        gatherUnitsCompleted({
          taskId: 'gather-1',
          itemId: 'palm-log',
          amount: 5,
        }),
      )

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(5)
    })
  })

  describe('craftUnitsCompleted', () => {
    it('removes craft materials and adds outputs to inventory', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'sand-ore', amount: 3 }))

      state = inventoryReducer(
        state,
        craftUnitsCompleted({
          taskId: 'craft-1',
          craftId: 'sand-bar',
          professionId: 'smithing',
          amount: 1,
          exp: 40,
          materials: [{ id: 'sand-ore', amount: 3 }],
          outputs: [{ id: 'sand-bar', amount: 1 }],
        }),
      )

      expect(itemAmountInSlots(state.slots, 'sand-ore')).toBe(0)
      expect(itemAmountInSlots(state.slots, 'sand-bar')).toBe(1)
    })
  })

  describe('battleKillsCompleted', () => {
    it('adds multiple quest drop items from a single battle completion', () => {
      const state = inventoryReducer(
        emptyInventoryState(),
        battleKillsCompleted({
          taskId: 'battle-1',
          monsterId: 'monkey',
          killCount: 3,
          expAmount: 0,
          questItems: [
            { itemId: 'monkey-token', amount: 2 },
            { itemId: 'helmet', amount: 1 },
          ],
          grantedAtMs: 1_000,
        }),
      )

      expect(itemAmountInSlots(state.slots, 'monkey-token')).toBe(2)
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
    })

    it('merges stackable drops and adds unstackable drops when inventory already has items', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'palm-log', amount: 4 }))
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))

      state = inventoryReducer(
        state,
        battleKillsCompleted({
          taskId: 'battle-2',
          monsterId: 'pirate',
          killCount: 1,
          expAmount: 0,
          questItems: [
            { itemId: 'palm-log', amount: 6 },
            { itemId: 'ring', amount: 1 },
          ],
          grantedAtMs: 1_000,
        }),
      )

      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(10)
      expect(state.slots.filter((slot) => slot?.item.id === 'palm-log')).toHaveLength(1)
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
      expect(itemAmountInSlots(state.slots, 'ring')).toBe(1)
    })
  })

  describe('battleLootCollected', () => {
    it('adds gold and multiple item stacks when loot is collected', () => {
      const state = inventoryReducer(
        emptyInventoryState(),
        battleLootCollected({
          taskId: 'battle-3',
          gold: 75,
          items: [
            { itemId: 'palm-log', amount: 8 },
            { itemId: 'sand-ore', amount: 3 },
          ],
        }),
      )

      expect(state.gold).toBe(75)
      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(8)
      expect(itemAmountInSlots(state.slots, 'sand-ore')).toBe(3)
    })

    it('adds gold and merges stackable loot into existing inventory stacks', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'sand-ore', amount: 2 }))

      state = inventoryReducer(
        state,
        battleLootCollected({
          taskId: 'battle-4',
          gold: 120,
          items: [
            { itemId: 'sand-ore', amount: 5 },
            { itemId: 'helmet', amount: 1 },
          ],
        }),
      )

      expect(state.gold).toBe(120)
      expect(itemAmountInSlots(state.slots, 'sand-ore')).toBe(7)
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
    })
  })

  describe('questCompleted', () => {
    it('consumes quest items and grants item rewards to inventory', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'monkey-token', amount: 5 }))

      state = inventoryReducer(
        state,
        questCompleted({
          questId: 'monkey-tokens',
          rewards: [{ id: 'sand-ore', amount: 10 }],
          exp: 80,
          consumedItems: [{ id: 'monkey-token', amount: 3 }],
        }),
      )

      expect(itemAmountInSlots(state.slots, 'monkey-token')).toBe(2)
      expect(itemAmountInSlots(state.slots, 'sand-ore')).toBe(10)
    })
  })

  describe('equipmentEquipped', () => {
    it('removes one equipped unit from the chosen inventory slot', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))

      state = inventoryReducer(
        state,
        equipmentEquipped({
          slotId: 'head',
          inventorySlotIndex: 0,
          equipmentItem: testEquippedSlot('helmet').item,
          replacedItem: null,
        }),
      )

      expect(state.slots[0]).toBeNull()
      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(0)
    })
  })

  describe('equipmentUnequipped', () => {
    it('returns the unequipped item to inventory', () => {
      let state = emptyInventoryState()

      state = inventoryReducer(
        state,
        equipmentUnequipped({
          slotId: 'head',
          equipmentItem: testEquippedSlot('helmet').item,
        }),
      )

      expect(itemAmountInSlots(state.slots, 'helmet')).toBe(1)
    })
  })

  describe('shopSlotPurchased', () => {
    it('subtracts gold and adds the bought item to inventory', () => {
      let state = emptyInventoryState()
      state = { ...state, gold: 20 }

      state = inventoryReducer(
        state,
        shopSlotPurchased({
          instanceId: 'verdant-marches:2:3',
          slotIndex: 0,
          itemId: 'palm-log',
          goldCost: 2,
          amount: 5,
        }),
      )

      expect(state.gold).toBe(18)
      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(5)
    })

    it('leaves inventory unchanged when gold is insufficient', () => {
      let state = emptyInventoryState()
      state = { ...state, gold: 1 }

      state = inventoryReducer(
        state,
        shopSlotPurchased({
          instanceId: 'verdant-marches:2:3',
          slotIndex: 0,
          itemId: 'palm-log',
          goldCost: 2,
          amount: 5,
        }),
      )

      expect(state.gold).toBe(1)
      expect(itemAmountInSlots(state.slots, 'palm-log')).toBe(0)
    })

    it('leaves gold unchanged when inventory cannot hold the item', () => {
      let state = emptyInventoryState()
      state = { ...state, gold: 40 }

      for (let index = 0; index < inventorySlotCount; index += 1) {
        state = inventoryReducer(state, inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))
      }

      state = inventoryReducer(
        state,
        shopSlotPurchased({
          instanceId: 'verdant-marches:2:3',
          slotIndex: 0,
          itemId: 'sword',
          goldCost: 30,
          amount: 1,
        }),
      )

      expect(state.gold).toBe(40)
      expect(itemAmountInSlots(state.slots, 'sword')).toBe(0)
    })
  })

  describe('chestOpened', () => {
    it('consumes one chest and applies rolled grants', () => {
      let state = emptyInventoryState()
      state = inventoryReducer(
        state,
        inventoryItemsAdded({ itemId: 'palm-beach-loot-chest', amount: 2 }),
      )

      state = inventoryReducer(
        state,
        chestOpened({
          inventorySlotIndex: 0,
          chestItemId: 'palm-beach-loot-chest',
          grants: [
            { kind: 'gold', amount: 40 },
            { kind: 'item', itemId: 'ring', amount: 1 },
          ],
        }),
      )

      expect(itemAmountInSlots(state.slots, 'palm-beach-loot-chest')).toBe(1)
      expect(selectInventoryGold({ inventory: state })).toBe(40)
      expect(itemAmountInSlots(state.slots, 'ring')).toBe(1)
    })
  })
})

describe('selectInventorySlots', () => {
  it('returns inventory slots from root state', () => {
    const slots = emptyInventoryState().slots
    const root = { inventory: { slots, gold: 0 } }

    expect(selectInventorySlots(root)).toBe(slots)
  })
})

describe('selectInventoryGold', () => {
  it('returns gold from root state', () => {
    const root = { inventory: { slots: emptyInventoryState().slots, gold: 42 } }

    expect(selectInventoryGold(root)).toBe(42)
  })
})
