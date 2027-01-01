import type { AppThunk } from '@/app/store'
import { defaultChestsByItemId } from '@/config/default/loaders/chests'
import { chestOpened } from '@/features/inventory/chestOpened'
import { rollChestLoot } from '@/lib/chests/rollChestLoot'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'

export function openChestFromInventory(args: {
  inventorySlotIndex: number
  chestItemId: string
}): AppThunk<ChestLootGrant[]> {
  return (dispatch, getState) => {
    const slot = getState().inventory.slots[args.inventorySlotIndex]
    if (
      !slot ||
      slot.item.type !== 'chest' ||
      slot.item.id !== args.chestItemId ||
      slot.amount < 1
    ) {
      return []
    }

    const chest = defaultChestsByItemId[args.chestItemId]
    if (!chest) {
      return []
    }

    const grants = rollChestLoot(chest, () => Math.random())
    dispatch(
      chestOpened({
        inventorySlotIndex: args.inventorySlotIndex,
        chestItemId: args.chestItemId,
        grants,
      }),
    )

    return grants
  }
}