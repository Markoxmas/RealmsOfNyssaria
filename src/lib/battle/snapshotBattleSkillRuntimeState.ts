import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

/** Copies the actor's cooldown and GCD timers for the next fight. */
export function snapshotBattleSkillRuntimeState(
  actor: BattleActorRuntime,
): BattleSkillRuntimeState {
  return {
    skillReadyAtById: { ...actor.skillReadyAtById },
    gcdReadyAt: actor.gcdReadyAt,
    busyUntil: actor.busyUntil,
  }
}
