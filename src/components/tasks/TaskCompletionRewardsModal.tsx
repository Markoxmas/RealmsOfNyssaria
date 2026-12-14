import { useEffect } from 'react'
import { LootStackCell } from '@/components/items/LootStackCell'
import { goldCurrency } from '@/config/default/loaders/currency'
import { defaultItemsById } from '@/config/default/loaders/items'
import { expandLootItemsForDisplay } from '@/lib/items/expandLootItemsForDisplay'
import type { TaskCompletionRewards } from '@/types/tasks/taskCompletionRewards'

type TaskCompletionRewardsModalProps = {
  title: string
  subtitle: string
  rewards: TaskCompletionRewards
  onCollect: () => void
  collectLabel?: string
}

export function TaskCompletionRewardsModal({
  title,
  subtitle,
  rewards,
  onCollect,
  collectLabel = 'Collect',
}: TaskCompletionRewardsModalProps) {
  const hasGold = rewards.gold > 0
  const itemEntries = expandLootItemsForDisplay(rewards.items)
  const hasLoot = hasGold || itemEntries.length > 0

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' || event.key === 'Enter') {
        onCollect()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onCollect])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 px-4"
      role="presentation"
      onClick={onCollect}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-rewards-title"
        className="w-full max-w-sm rounded-sm border border-stone-700/70 bg-stone-900 px-5 py-5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="task-rewards-title" className="font-serif text-xl text-amber-50">
          {title}
        </h2>
        <p className="mt-1 text-sm text-stone-400">{subtitle}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {hasLoot ? (
            <>
              {hasGold ? (
                <LootStackCell
                  name={goldCurrency.name}
                  icon={goldCurrency.icon}
                  amount={rewards.gold}
                />
              ) : null}
              {itemEntries.map((entry) => (
                <LootStackCell
                  key={entry.key}
                  name={entry.name}
                  icon={entry.icon}
                  amount={entry.amount}
                  item={defaultItemsById[entry.itemId]}
                />
              ))}
            </>
          ) : (
            <p className="text-sm text-stone-400">Nothing to show.</p>
          )}
        </div>

        <button
          type="button"
          onClick={onCollect}
          className="mt-6 rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50"
        >
          {collectLabel}
        </button>
      </div>
    </div>
  )
}