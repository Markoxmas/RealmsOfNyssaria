import { describe, expect, it } from 'vitest'
import { chestOpened } from '@/features/inventory/chestOpened'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { gatherUnitsCompleted } from '@/features/tasks/gatherUnitsCompleted'
import { getItemGainsFromInventoryAction } from '@/lib/achievements/getItemGainsFromInventoryAction'

describe('getItemGainsFromInventoryAction', () => {
  it('reads gains from inventoryItemsAdded', () => {
    const gains = getItemGainsFromInventoryAction(
      inventoryItemsAdded({ itemId: 'palm-log', amount: 4 }),
    )

    expect(gains).toEqual([{ itemId: 'palm-log', amount: 4 }])
  })

  it('reads gains from gatherUnitsCompleted', () => {
    const gains = getItemGainsFromInventoryAction(
      gatherUnitsCompleted({ taskId: 'g-1', itemId: 'sand-ore', amount: 2 }),
    )

    expect(gains).toEqual([{ itemId: 'sand-ore', amount: 2 }])
  })

  it('reads item grants from chestOpened', () => {
    const gains = getItemGainsFromInventoryAction(
      chestOpened({
        inventorySlotIndex: 0,
        chestItemId: 'palm-beach-loot-chest',
        grants: [
          { kind: 'gold', amount: 5 },
          { kind: 'item', itemId: 'ring', amount: 1 },
        ],
      }),
    )

    expect(gains).toEqual([{ itemId: 'ring', amount: 1 }])
  })
})