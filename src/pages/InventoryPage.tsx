import { useMemo, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { InventoryFilterTabBar } from '@/components/inventory/InventoryFilterTabBar'
import { InventoryGoldDisplay } from '@/components/inventory/InventoryGoldDisplay'
import { InventoryPagination } from '@/components/inventory/InventoryPagination'
import { InventorySlotCell } from '@/components/inventory/InventorySlotCell'
import { selectInventoryGold, selectInventorySlots } from '@/features/inventory/inventorySlice'
import { getFilteredInventorySlotEntries } from '@/lib/inventory/getFilteredInventorySlotEntries'
import { inventoryFilterTabLabel } from '@/lib/inventory/inventoryFilterTabLabel'
import { inventoryPageSize } from '@/lib/inventory/inventoryPageSize'
import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'

export function InventoryPage() {
  const slots = useAppSelector(selectInventorySlots)
  const gold = useAppSelector(selectInventoryGold)
  const [pageIndex, setPageIndex] = useState(0)
  const [activeFilterTab, setActiveFilterTab] = useState<InventoryFilterTabId | null>(null)

  const filteredEntries = useMemo(() => {
    if (activeFilterTab === null) {
      return null
    }

    return getFilteredInventorySlotEntries(slots, activeFilterTab)
  }, [activeFilterTab, slots])

  const visibleSlotCount =
    filteredEntries === null ? slots.length : filteredEntries.length

  const pageCount = Math.max(1, Math.ceil(visibleSlotCount / inventoryPageSize))
  const safePageIndex = Math.min(pageIndex, pageCount - 1)
  const pageStart = safePageIndex * inventoryPageSize

  const handleFilterTabChange = (tabId: InventoryFilterTabId | null) => {
    setActiveFilterTab(tabId)
    setPageIndex(0)
  }

  const headerDetail =
    activeFilterTab === null
      ? `${slots.length} slots · ${inventoryPageSize} per page`
      : `${visibleSlotCount} ${inventoryFilterTabLabel(activeFilterTab).toLowerCase()} · ${inventoryPageSize} per page`

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Inventory</h1>
        <p className="mt-1 text-sm text-stone-400">{headerDetail}</p>
      </div>

      <InventoryFilterTabBar activeTab={activeFilterTab} onTabChange={handleFilterTabChange} />

      {filteredEntries !== null && filteredEntries.length === 0 ? (
        <p className="text-sm text-stone-400">No items in this category.</p>
      ) : (
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {filteredEntries === null
            ? slots.slice(pageStart, pageStart + inventoryPageSize).map((slot, offset) => {
                const slotIndex = pageStart + offset
                return <InventorySlotCell key={slotIndex} index={slotIndex} slot={slot} />
              })
            : filteredEntries
                .slice(pageStart, pageStart + inventoryPageSize)
                .map(({ inventorySlotIndex, slot }) => (
                  <InventorySlotCell
                    key={inventorySlotIndex}
                    index={inventorySlotIndex}
                    slot={slot}
                  />
                ))}
        </div>
      )}

      <InventoryGoldDisplay gold={gold} />

      <InventoryPagination
        pageIndex={safePageIndex}
        pageCount={pageCount}
        onPageChange={setPageIndex}
      />
    </section>
  )
}