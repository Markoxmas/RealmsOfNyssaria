import { BattleCastBar } from '@/components/battle/BattleCastBar'
import { BattleSkillBar } from '@/components/battle/BattleSkillBar'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getBattleSkillPlaybackState } from '@/lib/battle/getBattleSkillPlaybackState'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

type CharacterBattleSkillHudProps = {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  loadout: SkillLoadout
  isComplete: boolean
  isBetweenBattles: boolean
}

export function CharacterBattleSkillHud({
  events,
  nowMs,
  battleIndex,
  loadout,
  isComplete,
  isBetweenBattles,
}: CharacterBattleSkillHudProps) {
  const playback = getBattleSkillPlaybackState({
    events,
    nowMs,
    battleIndex,
    loadout,
    skillsById: defaultSkillsById,
    isComplete,
    isBetweenBattles,
  })

  return (
    <div className="mt-1 flex flex-col gap-2">
      <BattleCastBar casting={playback.casting} />
      <BattleSkillBar slots={playback.slots} />
    </div>
  )
}
