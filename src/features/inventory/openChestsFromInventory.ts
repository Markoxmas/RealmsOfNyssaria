import type { AppThunk } from '@/app/store'
import { openChestFromInventory } from '@/features/inventory/openChestFromInventory'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'

/** Opens up to `count` chests from the same inventory stack; stops early if the stack runs out. */
export function openChestsFromInventory(args: {
  inventorySlotIndex: number
  chestItemId: string
  count: number
}): AppThunk<ChestLootGrant[]> {
  return (dispatch, getState) => {
    if (args.count < 1) {
      return []
    }

    const allGrants: ChestLootGrant[] = []

    for (let opened = 0; opened < args.count; opened += 1) {
      const slot = getState().inventory.slots[args.inventorySlotIndex]
      if (
        !slot ||
        slot.item.type !== 'chest' ||
        slot.item.id !== args.chestItemId ||
        slot.amount < 1
      ) {
        break
      }

      const grants = dispatch(
        openChestFromInventory({
          inventorySlotIndex: args.inventorySlotIndex,
          chestItemId: args.chestItemId,
        }),
      )
      allGrants.push(...grants)
    }

    return allGrants
  }
}