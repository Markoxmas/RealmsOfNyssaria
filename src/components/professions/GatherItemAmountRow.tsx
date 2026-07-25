import { AmountStepper } from '@/components/AmountStepper'
import { ProfessionLockedItemRow } from '@/components/professions/ProfessionLockedItemRow'
import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

type GatherItemAmountRowProps = {
  item: ProfessionGatherItem
  amount: number
  unlocked: boolean
  onAmountChange: (amount: number) => void
}

export function GatherItemAmountRow({
  item,
  amount,
  unlocked,
  onAmountChange,
}: GatherItemAmountRowProps) {
  if (!unlocked) {
    return <ProfessionLockedItemRow level={item.level} />
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-stone-100 bg-stone-950/20 px-3 py-2 text-sm">
      <span className="min-w-0">
        <span className="text-stone-100">{item.name}</span>
        <span className="ml-2 text-stone-400">({formatDurationMs(item.duration)})</span>
      </span>
      <AmountStepper value={amount} onChange={onAmountChange} />
    </div>
  )
}
