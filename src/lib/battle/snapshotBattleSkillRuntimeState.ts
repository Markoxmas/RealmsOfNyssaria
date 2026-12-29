import { snapshotCharacterBattleBuffs } from '@/lib/battle/snapshotCharacterBattleBuffs'
import {
  snapshotTransferableBattleDots,
  snapshotTransferableMonsterBattleBuffs,
} from '@/lib/battle/snapshotTransferableBattleEffects'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { Skill } from '@/types/skills/skill'

/** Copies the actor's cooldown, GCD timers, and remaining self-buffs for the next fight. */
export function snapshotBattleSkillRuntimeState(args: {
  actor: BattleActorRuntime
  buffs: ActiveBattleBuff[]
  dots: ActiveBattleDot[]
  endedAt: number
  skillsById: Record<string, Skill>
  characterWon: boolean
}): BattleSkillRuntimeState {
  const state: BattleSkillRuntimeState = {
    skillReadyAtById: { ...args.actor.skillReadyAtById },
    gcdReadyAt: args.actor.gcdReadyAt,
    busyUntil: args.actor.busyUntil,
    activeBuffs: snapshotCharacterBattleBuffs({ buffs: args.buffs, endedAt: args.endedAt }),
  }

  if (!args.characterWon) {
    return state
  }

  const transferableDots = snapshotTransferableBattleDots({
    dots: args.dots,
    endedAt: args.endedAt,
    skillsById: args.skillsById,
  })
  const transferableMonsterBuffs = snapshotTransferableMonsterBattleBuffs({
    buffs: args.buffs,
    endedAt: args.endedAt,
    skillsById: args.skillsById,
  })

  if (transferableDots.length > 0) {
    state.transferableDots = transferableDots
  }

  if (transferableMonsterBuffs.length > 0) {
    state.transferableMonsterBuffs = transferableMonsterBuffs
  }

  return state
}
