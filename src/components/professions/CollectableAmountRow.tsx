import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import type { CollectableItem } from '@/types/professions/collectableItem'

type CollectableAmountRowProps = {
  item: CollectableItem
  amount: number
  onAmountChange: (amount: number) => void
}

export function CollectableAmountRow({
  item,
  amount,
  onAmountChange,
}: CollectableAmountRowProps) {
  return (
    <label className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="min-w-0">
        <span className="text-stone-100">{item.name}</span>
        <span className="ml-2 text-stone-400">({formatDurationMs(item.duration)})</span>
      </span>
      <input
        type="number"
        min={0}
        step={1}
        value={amount}
        onChange={(event) => {
          const next = Number(event.target.value)
          onAmountChange(Number.isFinite(next) && next >= 0 ? Math.floor(next) : 0)
        }}
        className="w-20 rounded-sm border border-stone-600 bg-stone-900 px-2 py-1.5 text-right text-stone-100 outline-none focus:border-amber-600/70"
      />
    </label>
  )
}
