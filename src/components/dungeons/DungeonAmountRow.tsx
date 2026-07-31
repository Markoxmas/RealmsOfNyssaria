import { AmountStepper } from '@/components/AmountStepper'
import type { Dungeon } from '@/types/dungeons/dungeon'

type DungeonAmountRowProps = {
  dungeon: Dungeon
  amount: number
  onAmountChange: (amount: number) => void
}

export function DungeonAmountRow({
  dungeon,
  amount,
  onAmountChange,
}: DungeonAmountRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="min-w-0">
        <span className="text-stone-100">{dungeon.name}</span>
        <span className="ml-2 text-stone-400">
          ({dungeon.monsters.length} monsters / run)
        </span>
      </span>
      <AmountStepper value={amount} onChange={onAmountChange} />
    </div>
  )
}
