import { useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { InventoryGoldDisplay } from '@/components/inventory/InventoryGoldDisplay'
import { InventoryPagination } from '@/components/inventory/InventoryPagination'
import { InventorySlotCell } from '@/components/inventory/InventorySlotCell'
import { selectInventoryGold, selectInventorySlots } from '@/features/inventory/inventorySlice'
import { inventoryPageSize } from '@/lib/inventory/inventoryPageSize'

export function InventoryPage() {
  const slots = useAppSelector(selectInventorySlots)
  const gold = useAppSelector(selectInventoryGold)
  const [pageIndex, setPageIndex] = useState(0)

  const pageCount = Math.max(1, Math.ceil(slots.length / inventoryPageSize))
  const safePageIndex = Math.min(pageIndex, pageCount - 1)
  const pageStart = safePageIndex * inventoryPageSize
  const pageSlots = slots.slice(pageStart, pageStart + inventoryPageSize)

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Inventory</h1>
        <p className="mt-1 text-sm text-stone-400">
          {slots.length} slots · {inventoryPageSize} per page
        </p>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {pageSlots.map((slot, offset) => {
          const slotIndex = pageStart + offset
          return <InventorySlotCell key={slotIndex} index={slotIndex} slot={slot} />
        })}
      </div>

      <InventoryGoldDisplay gold={gold} />

      <InventoryPagination
        pageIndex={safePageIndex}
        pageCount={pageCount}
        onPageChange={setPageIndex}
      />
    </section>
  )
}
