import { useEffect, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { EquipItemCandidateCell } from '@/components/character/EquipItemCandidateCell'
import { selectCharacterEquipment } from '@/features/character/characterSlice'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { getUpgradeEquipmentEntries } from '@/lib/upgrade/getUpgradeEquipmentEntries'
import { upgradeEquipmentLocationKey } from '@/lib/upgrade/upgradeEquipmentLocationKey'
import { upgradeEquipmentLocationsEqual } from '@/lib/upgrade/upgradeEquipmentLocationsEqual'
import type { UpgradeEquipmentLocation } from '@/types/upgrade/upgradeEquipmentLocation'

type ChooseUpgradeEquipmentModalProps = {
  committedLocation: UpgradeEquipmentLocation | null
  onCancel: () => void
  onChoose: (location: UpgradeEquipmentLocation | null) => void
}

export function ChooseUpgradeEquipmentModal({
  committedLocation,
  onCancel,
  onChoose,
}: ChooseUpgradeEquipmentModalProps) {
  const slots = useAppSelector(selectInventorySlots)
  const equipment = useAppSelector(selectCharacterEquipment)
  const entries = getUpgradeEquipmentEntries(slots, equipment)
  const [draftLocation, setDraftLocation] = useState<UpgradeEquipmentLocation | null>(
    committedLocation,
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

  function handleToggle(location: UpgradeEquipmentLocation) {
    setDraftLocation((current) =>
      upgradeEquipmentLocationsEqual(current, location) ? null : location,
    )
  }

  function handleChoose() {
    onChoose(draftLocation)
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
            <p className="mt-1 text-sm text-stone-400">
              Pick a worn piece or an item from your inventory.
            </p>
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
                key={upgradeEquipmentLocationKey(entry.location)}
                item={entry.item}
                amount={entry.amount}
                overlayLabel={entry.location.kind === 'equipped' ? 'Worn' : undefined}
                selected={upgradeEquipmentLocationsEqual(draftLocation, entry.location)}
                onToggle={() => handleToggle(entry.location)}
              />
            ))
          ) : (
            <p className="text-sm text-stone-400">No equipment worn or in inventory.</p>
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
