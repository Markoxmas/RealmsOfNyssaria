import { useEffect } from 'react'
import { LootStackCell } from '@/components/items/LootStackCell'
import { defaultItemsById } from '@/config/default/loaders/items'
import { expandLootItemsForDisplay } from '@/lib/items/expandLootItemsForDisplay'
import type { PendingPetCollectLoot } from '@/types/pets/petsState'

type PetCollectClaimModalProps = {
  claimedLoot: PendingPetCollectLoot
  onClose: () => void
}

export function PetCollectClaimModal({ claimedLoot, onClose }: PetCollectClaimModalProps) {
  const itemEntries = expandLootItemsForDisplay(
    Object.entries(claimedLoot).map(([itemId, amount]) => ({ itemId, amount })),
  )

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' || event.key === 'Enter') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pet-collect-claim-title"
        className="w-full max-w-sm rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="pet-collect-claim-title" className="font-serif text-xl text-amber-50">
          Pet gather
        </h2>
        <p className="mt-1 text-sm text-stone-400">Your companions brought these items.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {itemEntries.length > 0 ? (
            itemEntries.map((entry) => (
              <LootStackCell
                key={entry.key}
                name={entry.name}
                icon={entry.icon}
                amount={entry.amount}
                item={defaultItemsById[entry.itemId]}
              />
            ))
          ) : (
            <p className="text-sm text-stone-400">Nothing to show.</p>
          )}
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-sm border border-amber-700/70 bg-amber-900/50 px-4 py-2 text-sm font-medium text-amber-50 hover:bg-amber-900/70"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  )
}