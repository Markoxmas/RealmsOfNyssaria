import { describe, expect, it } from 'vitest'
import characterReducer, {
  selectCharacter,
  selectCharacterEquipment,
} from '@/features/character/characterSlice'
import { characterCombatStatsRecalculated } from '@/features/character/characterCombatStatsRecalculated'
import { characterCombatSynced } from '@/features/character/characterCombatSynced'
import { subclassChosen } from '@/features/character/subclassChosen'
import { equipmentEquipped } from '@/features/character/equipmentEquipped'
import { equipmentUnequipped } from '@/features/character/equipmentUnequipped'
import { equipmentEnchanted } from '@/features/inventory/equipmentEnchanted'
import { equipmentFused } from '@/features/inventory/equipmentFused'
import { equipmentGemInserted } from '@/features/inventory/equipmentGemInserted'
import { questCompleted } from '@/features/quests/questCompleted'
import { battleKillsCompleted } from '@/features/tasks/battleKillsCompleted'
import { equipItemFromInventory } from '@/features/character/equipItemFromInventory'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'
import { createCharacterTestStore, runAppThunk } from '../../helpers/createCharacterTestStore'
import {
  testEquipmentInstance,
  testEquippedSlot,
  testWornItem,
} from '../../helpers/inventoryTestFixtures'

function characterState() {
  return {
    character: createInitialCharacter(),
  }
}

describe('characterReducer', () => {
  describe('subclassChosen', () => {
    it('stores a subclass that belongs to the character class', () => {
      const state = characterState()

      const next = characterReducer(state, subclassChosen('dark-mage'))

      expect(next.character.subclassId).toBe('dark-mage')
    })

    it('ignores a subclass from another class', () => {
      const state = characterState()

      const next = characterReducer(state, subclassChosen('protector'))

      expect(next.character.subclassId).toBe('dark-mage')
    })

    it('does not change subclass after one is already chosen', () => {
      const state = characterState()
      const chosen = characterReducer(state, subclassChosen('dark-mage'))

      const next = characterReducer(chosen, subclassChosen('elemental-mage'))

      expect(next.character.subclassId).toBe('dark-mage')
    })
  })

  describe('equipmentEquipped', () => {
    it('equips the item, recalculates stats, and stores the item on the slot', () => {
      const state = characterState()
      const baseTotalHp = state.character.totalHp
      const baseAtk = state.character.atk

      const next = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'head',
          inventorySlotIndex: 0,
          equipmentItem: testEquipmentInstance('helmet', {
            str: 0,
            int: 25,
            gems: [],
            enchantment: undefined,
          }),
          replacedItem: null,
        }),
      )

      expect(next.character.equipment.head?.item.id).toBe('helmet')
      expect(next.character.totalHp).toBeGreaterThan(baseTotalHp)
      expect(next.character.atk).toBeGreaterThan(baseAtk)
    })

    it('replaces the previous item when equipping again into the same slot', () => {
      let state = characterState()
      state = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'ring1',
          inventorySlotIndex: 0,
          equipmentItem: testEquipmentInstance('ring', { str: 0, int: 10 }),
          replacedItem: null,
        }),
      )

      const next = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'ring1',
          inventorySlotIndex: 1,
          equipmentItem: testEquipmentInstance('veteran-ring', { str: 0, int: 30 }),
          replacedItem: testEquipmentInstance('ring', { str: 0, int: 10 }),
        }),
      )

      expect(next.character.equipment.ring1?.item.id).toBe('veteran-ring')
      expect(next.character.atk).toBeGreaterThan(state.character.atk)
    })

    it('equips every equipment slot and recalculates stats for full gear', () => {
      const itemBySlot: Partial<Record<EquipmentSlotId, string>> = {
        necklace: 'necklace',
        ring1: 'ring',
        ring2: 'ring',
        head: 'helmet',
        shoulder: 'shoulder-pads',
        cloak: 'cloak',
        trinket: 'trinket',
        chest: 'chest',
        hands: 'gauntlet',
        legs: 'greaves',
        shoes: 'boots',
        mainHand: 'sword',
        offHand: 'bow',
      }

      let state = characterState()
      const baseTotalHp = state.character.totalHp
      let inventorySlotIndex = 0

      for (const slotId of equipmentSlotIds) {
        const itemId = itemBySlot[slotId]
        if (!itemId) {
          continue
        }

        state = characterReducer(
          state,
          equipmentEquipped({
            slotId,
            inventorySlotIndex,
            equipmentItem: testWornItem(itemId),
            replacedItem: null,
          }),
        )
        inventorySlotIndex += 1
      }

      expect(state.character.equipment.mount).toBeNull()
      for (const slotId of equipmentSlotIds) {
        const itemId = itemBySlot[slotId]
        if (!itemId) {
          continue
        }
        expect(state.character.equipment[slotId]?.item.id).toBe(itemId)
      }
      expect(state.character.totalHp).toBeGreaterThan(baseTotalHp)
    })
  })

  describe('equipItemFromInventory', () => {
    it('does not equip when item subtype does not match the slot', () => {
      const store = createCharacterTestStore()
      store.dispatch(inventoryItemsAdded({ itemId: 'chest', amount: 1 }))
      const before = store.getState()

      runAppThunk(
        store,
        equipItemFromInventory({
          slotId: 'head',
          inventorySlotIndex: 0,
          itemId: 'chest',
        }),
      )

      expect(store.getState()).toEqual(before)
    })

    it('does not equip when character level is below the item requirement', () => {
      const store = createCharacterTestStore()
      store.dispatch(inventoryItemsAdded({ itemId: 'veteran-ring', amount: 1 }))
      const before = store.getState()

      runAppThunk(
        store,
        equipItemFromInventory({
          slotId: 'ring1',
          inventorySlotIndex: 0,
          itemId: 'veteran-ring',
        }),
      )

      expect(store.getState()).toEqual(before)
    })

    it('does not equip when item class does not match the character class', () => {
      const store = createCharacterTestStore()
      store.dispatch(inventoryItemsAdded({ itemId: 'bow', amount: 1 }))
      const before = store.getState()

      runAppThunk(
        store,
        equipItemFromInventory({
          slotId: 'offHand',
          inventorySlotIndex: 0,
          itemId: 'bow',
        }),
      )

      expect(store.getState()).toEqual(before)
    })

    it('does not equip inventory items into the mount slot', () => {
      const store = createCharacterTestStore()
      store.dispatch(inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))
      const before = store.getState()

      runAppThunk(
        store,
        equipItemFromInventory({
          slotId: 'mount',
          inventorySlotIndex: 0,
          itemId: 'helmet',
        }),
      )

      expect(store.getState()).toEqual(before)
    })
  })

  describe('equipmentUnequipped', () => {
    it('clears the slot and recalculates stats after unequip', () => {
      let state = characterState()
      state = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'head',
          inventorySlotIndex: 0,
          equipmentItem: testEquippedSlot('helmet').item,
          replacedItem: null,
        }),
      )
      const equippedTotalHp = state.character.totalHp

      const next = characterReducer(
        state,
        equipmentUnequipped({
          slotId: 'head',
          equipmentItem: testEquippedSlot('helmet').item,
        }),
      )

      expect(next.character.equipment.head).toBeNull()
      expect(next.character.totalHp).toBeLessThan(equippedTotalHp)
    })
  })

  describe('equipmentGemInserted', () => {
    it('sockets a gem on worn gear and recalculates combat stats', () => {
      const helmet = testEquipmentInstance('helmet', {
        str: 0,
        int: 10,
        gems: [],
        enchantment: undefined,
      })
      let state = characterState()
      state = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'head',
          inventorySlotIndex: 0,
          equipmentItem: helmet,
          replacedItem: null,
        }),
      )
      const critDamageBeforeGem = state.character.critDamage

      const next = characterReducer(
        state,
        equipmentGemInserted({
          location: { kind: 'equipped', slotId: 'head' },
          equipmentItemId: 'helmet',
          gemInventorySlotIndex: 1,
          gemId: 'sapphire-of-focus',
        }),
      )

      expect(next.character.equipment.head?.item.gems).toEqual(['sapphire-of-focus'])
      expect(next.character.critDamage).toBeGreaterThan(critDamageBeforeGem)
    })

    it('ignores gem inserts that target inventory instead of worn gear', () => {
      const state = characterState()
      const next = characterReducer(
        state,
        equipmentGemInserted({
          location: { kind: 'inventory', inventorySlotIndex: 0 },
          equipmentItemId: 'helmet',
          gemInventorySlotIndex: 1,
          gemId: 'garnet-of-strength',
        }),
      )

      expect(next).toEqual(state)
    })
  })

  describe('equipmentEnchanted', () => {
    it('applies an enchantment on worn gear and recalculates combat stats', () => {
      const helmet = testEquipmentInstance('helmet', { gems: [], enchantment: undefined })
      let state = characterState()
      state = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'head',
          inventorySlotIndex: 0,
          equipmentItem: helmet,
          replacedItem: null,
        }),
      )
      const defBefore = state.character.def

      const next = characterReducer(
        state,
        equipmentEnchanted({
          location: { kind: 'equipped', slotId: 'head' },
          equipmentItemId: 'helmet',
          enchantmentInventorySlotIndex: 2,
          enchantmentId: 'bulwark-rune',
        }),
      )

      expect(next.character.equipment.head?.item.enchantment).toBe('bulwark-rune')
      expect(next.character.def).toBeGreaterThan(defBefore)
    })
  })

  describe('equipmentFused', () => {
    it('increments fusion level on worn gear', () => {
      const blade = testEquipmentInstance('crystal-blade', {})
      let state = characterState()
      state = characterReducer(
        state,
        equipmentEquipped({
          slotId: 'mainHand',
          inventorySlotIndex: 0,
          equipmentItem: blade,
          replacedItem: null,
        }),
      )

      const next = characterReducer(
        state,
        equipmentFused({
          location: { kind: 'equipped', slotId: 'mainHand' },
          equipmentItemId: 'crystal-blade',
          donorInventorySlotIndex: 1,
          donorItemId: 'crystal-blade',
        }),
      )

      expect(next.character.equipment.mainHand?.item.fusionLevel).toBe(1)
    })
  })

  describe('battleKillsCompleted', () => {
    it('adds experience without leveling when kill reward stays below the threshold', () => {
      const state = characterState()

      const next = characterReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-1',
          monsterId: 'wolf',
          killCount: 1,
          expAmount: 35,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      expect(next.character.level).toBe(1)
      expect(next.character.exp).toBe(35)
    })

    it('adds experience from multiple kills and levels up when total crosses the threshold', () => {
      const state = characterState()
      const required = expRequiredForLevel(
        state.character.baseExp,
        state.character.expConst,
        state.character.level,
      )
      const firstKill = Math.floor(required / 2)
      const secondKill = required - firstKill

      let next = characterReducer(
        state,
        battleKillsCompleted({
          taskId: 'task-1',
          monsterId: 'wolf',
          killCount: 3,
          expAmount: firstKill,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      next = characterReducer(
        next,
        battleKillsCompleted({
          taskId: 'task-1',
          monsterId: 'wolf',
          killCount: 2,
          expAmount: secondKill,
          questItems: [],
          grantedAtMs: 1_000,
        }),
      )

      expect(next.character.level).toBe(2)
      expect(next.character.exp).toBe(0)
      expect(next.character.hp).toBe(next.character.totalHp)
    })
  })

  describe('questCompleted', () => {
    it('adds quest experience without leveling when reward stays below the threshold', () => {
      const state = characterState()

      const next = characterReducer(
        state,
        questCompleted({
          questId: 'quest-1',
          rewards: [],
          exp: 40,
          consumedItems: [],
        }),
      )

      expect(next.character.level).toBe(1)
      expect(next.character.exp).toBe(40)
    })

    it('levels up when quest experience meets the next level threshold', () => {
      const state = characterState()
      const required = expRequiredForLevel(
        state.character.baseExp,
        state.character.expConst,
        state.character.level,
      )

      const next = characterReducer(
        state,
        questCompleted({
          questId: 'quest-2',
          rewards: [],
          exp: required,
          consumedItems: [],
        }),
      )

      expect(next.character.level).toBe(2)
      expect(next.character.exp).toBe(0)
      expect(next.character.hp).toBe(next.character.totalHp)
    })
  })

  describe('characterCombatStatsRecalculated', () => {
    it('applies extra bonuses to crit rate and crit damage', () => {
      const state = characterState()
      const extraBonuses = createEmptyCharacterBonusStatTotals()
      extraBonuses.critRate = 0.5
      extraBonuses.critDamage = 1

      const next = characterReducer(
        state,
        characterCombatStatsRecalculated({ extraBonuses }),
      )

      expect(next.character.critRate).toBeCloseTo(state.character.baseCritRate + 0.5)
      expect(next.character.critDamage).toBeCloseTo(state.character.baseCritDamage + 1)
    })
  })

  describe('characterCombatSynced', () => {
    it('sets current and max HP from battle sync payload', () => {
      const state = characterState()

      const next = characterReducer(
        state,
        characterCombatSynced({
          hp: 80,
          totalHp: 200,
          resource: 50,
          totalResource: 120,
        }),
      )

      expect(next.character.hp).toBe(80)
      expect(next.character.totalHp).toBe(200)
      expect(next.character.resource).toBe(50)
      expect(next.character.totalResource).toBe(120)
    })

    it('caps current HP at max HP when sync payload HP is above max', () => {
      const state = characterState()

      const next = characterReducer(
        state,
        characterCombatSynced({
          hp: 250,
          totalHp: 200,
          resource: 150,
          totalResource: 120,
        }),
      )

      expect(next.character.totalHp).toBe(200)
      expect(next.character.hp).toBe(200)
      expect(next.character.totalResource).toBe(120)
      expect(next.character.resource).toBe(120)
    })
  })
})

describe('selectCharacter', () => {
  it('returns the character from root state', () => {
    const character = createInitialCharacter()
    const root = { character: { character } }

    expect(selectCharacter(root)).toBe(character)
  })
})

describe('selectCharacterEquipment', () => {
  it('returns the equipment map from root state', () => {
    const character = createInitialCharacter()
    const root = { character: { character } }

    expect(selectCharacterEquipment(root)).toBe(character.equipment)
  })
})
