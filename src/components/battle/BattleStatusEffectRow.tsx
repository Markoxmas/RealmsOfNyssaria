import { BattleDotIcon } from '@/components/battle/BattleDotIcon'
import type { BattleBuffPlayback } from '@/types/battle/battleBuffPlayback'
import type { BattleDotPlayback } from '@/types/battle/battleDotPlayback'

type BattleStatusEffectRowProps = {
  dots: BattleDotPlayback[]
  buffs: BattleBuffPlayback[]
}

export function BattleStatusEffectRow({ dots, buffs }: BattleStatusEffectRowProps) {
  if (dots.length === 0 && buffs.length === 0) {
    return null
  }

  return (
    <div
      className="flex flex-nowrap gap-1 overflow-x-auto"
      aria-label="Active damage over time, buffs, and debuffs"
    >
      {dots.map((dot) => (
        <BattleDotIcon key={`dot-${dot.skillId}`} dot={dot} />
      ))}
      {buffs.map((buff) => (
        <BattleDotIcon key={`buff-${buff.skillId}`} dot={buff} />
      ))}
    </div>
  )
}