import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

export type BattleResult = {
  events: BattleEvent[]
  startedAt: number
  endedAt: number
  characterHp: number
  characterResource: number
  characterShield: number
  monsterHp: number
  outcome: BattleOutcome
  characterSkillState: BattleSkillRuntimeState
}
