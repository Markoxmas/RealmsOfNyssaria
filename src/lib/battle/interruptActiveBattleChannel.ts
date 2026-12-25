import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** Stops a channel early so the next fight is not blocked by leftover busy time. */
export function interruptActiveBattleChannel(actor: BattleActorRuntime, at: number): void {
  if (actor.pendingSkill?.skillType !== 'channeling-spell') {
    return
  }

  actor.busyUntil = Math.min(actor.busyUntil, at)
  clearBattleActorPendingAction(actor)
}
