import { useEffect, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { EquipItemCandidateCell } from '@/components/character/EquipItemCandidateCell'
import { defaultItemsById } from '@/config/default/loaders/items'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { getEquipmentInventoryEntries } from '@/lib/inventory/getEquipmentInventoryEntries'

type ChooseUpgradeEquipmentModalProps = {
  committedInventorySlotIndex: number | null
  onCancel: () => void
  onChoose: (inventorySlotIndex: number | null) => void
}

export function ChooseUpgradeEquipmentModal({
  committedInventorySlotIndex,
  onCancel,
  onChoose,
}: ChooseUpgradeEquipmentModalProps) {
  const slots = useAppSelector(selectInventorySlots)
  const entries = getEquipmentInventoryEntries(slots, defaultItemsById)
  const [draftInventorySlotIndex, setDraftInventorySlotIndex] = useState<number | null>(
    committedInventorySlotIndex,
  )

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onCancel])

  function handleToggle(inventorySlotIndex: number) {
    setDraftInventorySlotIndex((current) =>
      current === inventorySlotIndex ? null : inventorySlotIndex,
    )
  }

  function handleChoose() {
    onChoose(draftInventorySlotIndex)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="choose-upgrade-equipment-title"
        className="w-full max-w-sm rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="choose-upgrade-equipment-title" className="font-serif text-xl text-amber-50">
              Choose equipment
            </h2>
            <p className="mt-1 text-sm text-stone-400">Pick a piece from your inventory.</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm border border-stone-700/70 px-2 py-1 text-sm text-stone-300 transition-colors hover:border-stone-500 hover:text-amber-50"
            aria-label="Close"
          >
            X
          </button>
        </div>

        <div className="scrollbar-hidden mt-5 flex max-h-64 flex-wrap gap-3 overflow-y-auto">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <EquipItemCandidateCell
                key={entry.inventorySlotIndex}
                entry={entry}
                selected={draftInventorySlotIndex === entry.inventorySlotIndex}
                onToggle={() => handleToggle(entry.inventorySlotIndex)}
              />
            ))
          ) : (
            <p className="text-sm text-stone-400">No equipment in inventory.</p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm border border-stone-600/80 bg-stone-800/60 px-4 py-2 text-sm text-stone-200 transition-colors hover:border-stone-500 hover:bg-stone-700/60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleChoose}
            className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50"
          >
            Choose
          </button>
        </div>
      </div>
    </div>
  )
}