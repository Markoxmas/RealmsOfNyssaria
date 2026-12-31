import { describe, expect, it } from 'vitest'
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
})