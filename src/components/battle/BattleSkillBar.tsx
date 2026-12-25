import { BattleSkillSlot } from '@/components/battle/BattleSkillSlot'
import type { BattleSkillSlotPlayback } from '@/types/battle/battleSkillPlaybackState'

type BattleSkillBarProps = {
  slots: BattleSkillSlotPlayback[]
}

export function BattleSkillBar({ slots }: BattleSkillBarProps) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Combat skills">
      {slots.map((slot, index) => (
        <BattleSkillSlot key={`skill-slot-${index + 1}`} slot={slot} slotNumber={index + 1} />
      ))}
    </div>
  )
}
