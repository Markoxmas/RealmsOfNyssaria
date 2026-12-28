import { itemMatchesInventoryFilterTab } from '@/lib/inventory/itemMatchesInventoryFilterTab'
import type { FilteredInventorySlotEntry } from '@/types/inventory/filteredInventorySlotEntry'
import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

/** Filled slots that match the filter tab, preserving real slot indices. */
export function getFilteredInventorySlotEntries(
  slots: InventorySlot[],
  tabId: InventoryFilterTabId,
): FilteredInventorySlotEntry[] {
  return slots.flatMap((slot, inventorySlotIndex) => {
    if (slot === null || !itemMatchesInventoryFilterTab(slot.item, tabId)) {
      return []
    }

    return [{ inventorySlotIndex, slot }]
  })
}