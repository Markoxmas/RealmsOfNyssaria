import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { EquipItemCandidateCell } from '@/components/character/EquipItemCandidateCell'
import {
  consumableLoadoutSlotCleared,
  consumableLoadoutSlotEquipped,
  selectConsumableLoadout,
} from '@/features/skills/skillsSlice'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { getConsumableInventoryEntries } from '@/lib/inventory/getConsumableInventoryEntries'
import type { ConsumableLoadoutSlotIndex } from '@/types/skills/consumableLoadout'

type EquipConsumableModalProps = {
  slotIndex: ConsumableLoadoutSlotIndex
  onClose: () => void
}

export function EquipConsumableModal({ slotIndex, onClose }: EquipConsumableModalProps) {
  const dispatch = useAppDispatch()
  const slots = useAppSelector(selectInventorySlots)
  const consumableLoadout = useAppSelector(selectConsumableLoadout)
  const [selectedInventorySlotIndex, setSelectedInventorySlotIndex] = useState<number | null>(
    null,
  )

  const candidates = getConsumableInventoryEntries(slots)
  const canEquip = selectedInventorySlotIndex !== null
  const equippedItemId = consumableLoadout[slotIndex]
  const canUnequip = equippedItemId !== null

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  function handleToggle(inventorySlotIndex: number) {
    setSelectedInventorySlotIndex((current) =>
      current === inventorySlotIndex ? null : inventorySlotIndex,
    )
  }

  function handleEquip() {
    if (selectedInventorySlotIndex === null) {
      return
    }

    const entry = candidates.find(
      (candidate) => candidate.inventorySlotIndex === selectedInventorySlotIndex,
    )
    if (!entry) {
      return
    }

    dispatch(
      consumableLoadoutSlotEquipped({
        slotIndex,
        itemId: entry.itemId,
      }),
    )
    onClose()
  }

  function handleUnequip() {
    if (!canUnequip) {
      return
    }

    dispatch(consumableLoadoutSlotCleared({ slotIndex }))
    setSelectedInventorySlotIndex(null)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="equip-consumable-title"
        className="w-full max-w-sm rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="equip-consumable-title" className="font-serif text-xl text-amber-50">
              Consumable slot {slotIndex + 1}
            </h2>
            <p className="mt-1 text-sm text-stone-400">Choose a food or potion from inventory.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-stone-700/70 px-2 py-1 text-sm text-stone-300 transition-colors hover:border-stone-500 hover:text-amber-50"
            aria-label="Close"
          >
            X
          </button>
        </div>

        <div className="scrollbar-hidden mt-5 flex max-h-64 flex-wrap gap-3 overflow-y-auto">
          {candidates.length > 0 ? (
            candidates.map((entry) => (
              <EquipItemCandidateCell
                key={entry.inventorySlotIndex}
                item={entry.item}
                amount={entry.amount}
                selected={selectedInventorySlotIndex === entry.inventorySlotIndex}
                onToggle={() => handleToggle(entry.inventorySlotIndex)}
              />
            ))
          ) : (
            <p className="text-sm text-stone-400">No consumables in inventory.</p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {canUnequip ? (
            <button
              type="button"
              onClick={handleUnequip}
              className="rounded-sm border border-stone-600/80 bg-stone-800/60 px-4 py-2 text-sm text-stone-200 transition-colors hover:border-stone-500 hover:bg-stone-700/60"
            >
              Unequip
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleEquip}
            disabled={!canEquip}
            className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-800/40 disabled:text-stone-500"
          >
            Equip
          </button>
        </div>
      </div>
    </div>
  )
}