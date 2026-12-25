import { BattleDotIcon } from '@/components/battle/BattleDotIcon'
import type { BattleBuffPlayback } from '@/types/battle/battleBuffPlayback'

type BattleBuffRowProps = {
  buffs: BattleBuffPlayback[]
}

export function BattleBuffRow({ buffs }: BattleBuffRowProps) {
  if (buffs.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-1" aria-label="Active buffs and debuffs">
      {buffs.map((buff) => (
        <BattleDotIcon key={buff.skillId} dot={buff} />
      ))}
    </div>
  )
}
