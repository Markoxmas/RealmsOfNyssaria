import { useCallback, useMemo, useState } from 'react'
import { useStore } from 'react-redux'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import type { RootState } from '@/app/store'
import { ChestOpenResultsModal } from '@/components/inventory/ChestOpenResultsModal'
import { InventoryFilterTabBar } from '@/components/inventory/InventoryFilterTabBar'
import { InventoryGoldDisplay } from '@/components/inventory/InventoryGoldDisplay'
import { InventoryPagination } from '@/components/inventory/InventoryPagination'
import { InventorySlotCell } from '@/components/inventory/InventorySlotCell'
import { equipItemFromInventory } from '@/features/character/equipItemFromInventory'
import { selectCharacter } from '@/features/character/characterSlice'
import { openChestFromInventory } from '@/features/inventory/openChestFromInventory'
import { openChestsFromInventory } from '@/features/inventory/openChestsFromInventory'
import { selectInventoryGold, selectInventorySlots } from '@/features/inventory/inventorySlice'
import { resolveEquipmentSlotIdForEquip } from '@/lib/character/resolveEquipmentSlotIdForEquip'
import { chestLootGrantsToDisplay } from '@/lib/chests/chestLootGrantsToDisplay'
import { getChestStackAmountInSlot } from '@/lib/inventory/getChestStackAmountInSlot'
import { getFilteredInventorySlotEntries } from '@/lib/inventory/getFilteredInventorySlotEntries'
import { inventoryFilterTabLabel } from '@/lib/inventory/inventoryFilterTabLabel'
import { inventoryPageSize } from '@/lib/inventory/inventoryPageSize'
import type { InventoryFilterTabId } from '@/types/inventory/inventoryFilterTabId'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'

type ChestOpenModalState = {
  chestName: string
  chestItemId: string
  inventorySlotIndex: number
  /** Loot from the current modal batch only (not cumulative across opens). */
  grants: ChestLootGrant[]
  chestsOpenedInBatch: number
  /** Bumps when a new batch modal is shown (remount). */
  batchKey: number
}

export function InventoryPage() {
  const dispatch = useAppDispatch()
  const store = useStore<RootState>()
  const slots = useAppSelector(selectInventorySlots)
  const gold = useAppSelector(selectInventoryGold)
  const character = useAppSelector(selectCharacter)
  const [pageIndex, setPageIndex] = useState(0)
  const [activeFilterTab, setActiveFilterTab] = useState<InventoryFilterTabId | null>(null)
  const [chestOpenModal, setChestOpenModal] = useState<ChestOpenModalState | null>(null)

  const chestOpenModalEntries = useMemo(() => {
    if (chestOpenModal === null) {
      return []
    }

    return chestLootGrantsToDisplay(chestOpenModal.grants ?? [])
  }, [chestOpenModal])

  const chestOpenModalRemaining = useMemo(() => {
    if (chestOpenModal === null) {
      return 0
    }

    return getChestStackAmountInSlot(
      slots,
      chestOpenModal.inventorySlotIndex,
      chestOpenModal.chestItemId,
    )
  }, [chestOpenModal, slots])

  const handleOpenMoreChests = useCallback(
    (count: number | 'all') => {
      if (chestOpenModal === null) {
        return
      }

      const remaining = getChestStackAmountInSlot(
        slots,
        chestOpenModal.inventorySlotIndex,
        chestOpenModal.chestItemId,
      )
      if (remaining < 1) {
        return
      }

      const openCount = count === 'all' ? remaining : Math.min(count, remaining)
      const context = chestOpenModal

      setChestOpenModal(null)

      const rolledGrants = openChestsFromInventory({
        inventorySlotIndex: context.inventorySlotIndex,
        chestItemId: context.chestItemId,
        count: openCount,
      })(dispatch, store.getState)

      queueMicrotask(() => {
        setChestOpenModal({
          chestName: context.chestName,
          chestItemId: context.chestItemId,
          inventorySlotIndex: context.inventorySlotIndex,
          grants: rolledGrants,
          chestsOpenedInBatch: openCount,
          batchKey: context.batchKey + 1,
        })
      })
    },
    [chestOpenModal, dispatch, slots, store],
  )

  const handleFilledSlotDoubleClick = useCallback(
    (inventorySlotIndex: number) => {
      const slot = slots[inventorySlotIndex]
      if (slot === null) {
        return
      }

      const item = slot.item
      if (item.type === 'equipment') {
        const equipmentSlotId = resolveEquipmentSlotIdForEquip(
          item,
          character.equipment,
          character.classId,
          character.level,
        )
        if (equipmentSlotId === null) {
          return
        }

        dispatch(
          equipItemFromInventory({
            slotId: equipmentSlotId,
            inventorySlotIndex,
            itemId: item.id,
          }),
        )
        return
      }

      if (item.type === 'chest') {
        const grants = openChestFromInventory({
          inventorySlotIndex,
          chestItemId: item.id,
        })(dispatch, store.getState)

        setChestOpenModal({
          chestName: item.name,
          chestItemId: item.id,
          inventorySlotIndex,
          grants,
          chestsOpenedInBatch: 1,
          batchKey: 0,
        })
      }
    },
    [character.classId, character.equipment, character.level, dispatch, slots, store],
  )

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
                return (
                  <InventorySlotCell
                    key={slotIndex}
                    index={slotIndex}
                    slot={slot}
                    onDoubleClickFilledSlot={handleFilledSlotDoubleClick}
                  />
                )
              })
            : filteredEntries
                .slice(pageStart, pageStart + inventoryPageSize)
                .map(({ inventorySlotIndex, slot }) => (
                  <InventorySlotCell
                    key={inventorySlotIndex}
                    index={inventorySlotIndex}
                    slot={slot}
                    onDoubleClickFilledSlot={handleFilledSlotDoubleClick}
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

      {chestOpenModal ? (
        <ChestOpenResultsModal
          key={chestOpenModal.batchKey}
          chestName={chestOpenModal.chestName}
          chestsOpenedInBatch={chestOpenModal.chestsOpenedInBatch}
          entries={chestOpenModalEntries}
          remainingCount={chestOpenModalRemaining}
          onOpenMore={handleOpenMoreChests}
          onClose={() => {
            setChestOpenModal(null)
          }}
        />
      ) : null}
    </section>
  )
}