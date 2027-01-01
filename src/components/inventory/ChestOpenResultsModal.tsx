import { useEffect } from 'react'
import { LootStackCell } from '@/components/items/LootStackCell'
import type { ChestLootGrantDisplayEntry } from '@/lib/chests/chestLootGrantsToDisplay'

type ChestOpenResultsModalProps = {
  chestName: string
  chestsOpenedInBatch: number
  entries: ChestLootGrantDisplayEntry[]
  remainingCount: number
  onOpenMore: (count: number | 'all') => void
  onClose: () => void
}

export function ChestOpenResultsModal({
  chestName,
  chestsOpenedInBatch,
  entries,
  remainingCount,
  onOpenMore,
  onClose,
}: ChestOpenResultsModalProps) {
  const lootEntries = entries ?? []
  const canOpenMore = remainingCount > 0
  const showOpenTen = remainingCount >= 10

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="chest-open-title"
        className="max-h-[min(85vh,36rem)] w-full max-w-sm overflow-y-auto rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="chest-open-title" className="font-serif text-xl text-amber-50">
          {chestName} opened
        </h2>
        <p className="mt-1 text-sm text-stone-400">
          Loot from {chestsOpenedInBatch === 1 ? '1 chest' : `${chestsOpenedInBatch} chests`}{' '}
          (added to your inventory).
          {canOpenMore ? ` ${remainingCount} left in this stack.` : null}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {lootEntries.length > 0 ? (
            lootEntries.map((entry) => (
              <LootStackCell
                key={entry.key}
                name={entry.name}
                icon={entry.icon}
                amount={entry.amount}
                item={entry.item}
              />
            ))
          ) : (
            <p className="text-sm text-stone-400">Nothing inside this time.</p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          {canOpenMore ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onOpenMore(1)
                }}
                className="rounded-sm border border-stone-600/80 bg-stone-800/80 px-3 py-2 text-sm font-medium text-amber-50 hover:bg-stone-700/80"
              >
                Open 1
              </button>
              {showOpenTen ? (
                <button
                  type="button"
                  onClick={() => {
                    onOpenMore(10)
                  }}
                  className="rounded-sm border border-stone-600/80 bg-stone-800/80 px-3 py-2 text-sm font-medium text-amber-50 hover:bg-stone-700/80"
                >
                  Open 10
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  onOpenMore('all')
                }}
                className="rounded-sm border border-amber-600/70 bg-amber-900/40 px-3 py-2 text-sm font-medium text-amber-50 hover:bg-amber-800/50"
              >
                Open all ({remainingCount})
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-amber-600/70 bg-amber-900/50 px-4 py-2 text-sm font-medium text-amber-50 hover:bg-amber-800/60"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}