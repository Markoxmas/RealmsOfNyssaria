import { AmountStepper } from '@/components/AmountStepper'
import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

type GatherItemAmountRowProps = {
  item: ProfessionGatherItem
  amount: number
  onAmountChange: (amount: number) => void
}

export function GatherItemAmountRow({
  item,
  amount,
  onAmountChange,
}: GatherItemAmountRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="min-w-0">
        <span className="text-stone-100">{item.name}</span>
        <span className="ml-2 text-stone-400">({formatDurationMs(item.duration)})</span>
      </span>
      <AmountStepper value={amount} onChange={onAmountChange} />
    </div>
  )
}
