import { useState } from 'react'
import { CollectableAmountRow } from '@/components/professions/CollectableAmountRow'
import type { CollectableItem } from '@/types/professions/collectableItem'

type ProfessionTaskFormProps = {
  items: CollectableItem[]
}

export function ProfessionTaskForm({ items }: ProfessionTaskFormProps) {
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(items.map((item) => [item.id, 0])),
  )

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <CollectableAmountRow
              item={item}
              amount={amounts[item.id] ?? 0}
              onAmountChange={(amount) =>
                setAmounts((current) => ({
                  ...current,
                  [item.id]: amount,
                }))
              }
            />
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="self-start rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50"
      >
        Start
      </button>
    </div>
  )
}
