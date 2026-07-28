import { AmountStepper } from '@/components/AmountStepper'
import type { Monster } from '@/types/monsters/monster'

type MonsterAmountRowProps = {
  monster: Monster
  amount: number
  onAmountChange: (amount: number) => void
}

export function MonsterAmountRow({ monster, amount, onAmountChange }: MonsterAmountRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="min-w-0">
        <span className="text-stone-100">{monster.name}</span>
        <span className="ml-2 text-stone-400">(Lv {monster.level})</span>
      </span>
      <AmountStepper value={amount} onChange={onAmountChange} />
    </div>
  )
}
