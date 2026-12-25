import { getBuffedBattleCombatant } from '@/lib/battle/getBuffedBattleCombatant'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'

/** Recomputes both actors' live combat stats from base snapshots and active buffs. */
export function refreshBattleBuffedCombatants(args: {
  character: BattleActorRuntime
  monster: BattleActorRuntime
  buffs: ActiveBattleBuff[]
  nowMs: number
}): void {
  args.character.combatant = getBuffedBattleCombatant({
    base: args.character.baseCombatant,
    buffs: args.buffs,
    target: 'character',
    nowMs: args.nowMs,
  })
  args.monster.combatant = getBuffedBattleCombatant({
    base: args.monster.baseCombatant,
    buffs: args.buffs,
    target: 'monster',
    nowMs: args.nowMs,
  })
}
