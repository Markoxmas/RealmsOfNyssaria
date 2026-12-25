import { BattleDotIcon } from '@/components/battle/BattleDotIcon'
import type { BattleDotPlayback } from '@/types/battle/battleDotPlayback'

type BattleDotRowProps = {
  dots: BattleDotPlayback[]
}

export function BattleDotRow({ dots }: BattleDotRowProps) {
  if (dots.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-1" aria-label="Active damage over time effects">
      {dots.map((dot) => (
        <BattleDotIcon key={dot.skillId} dot={dot} />
      ))}
    </div>
  )
}
