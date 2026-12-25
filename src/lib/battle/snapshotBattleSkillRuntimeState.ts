import { snapshotCharacterBattleBuffs } from '@/lib/battle/snapshotCharacterBattleBuffs'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

/** Copies the actor's cooldown, GCD timers, and remaining self-buffs for the next fight. */
export function snapshotBattleSkillRuntimeState(
  actor: BattleActorRuntime,
  buffs: ActiveBattleBuff[],
  endedAt: number,
): BattleSkillRuntimeState {
  return {
    skillReadyAtById: { ...actor.skillReadyAtById },
    gcdReadyAt: actor.gcdReadyAt,
    busyUntil: actor.busyUntil,
    activeBuffs: snapshotCharacterBattleBuffs({ buffs, endedAt }),
  }
}
