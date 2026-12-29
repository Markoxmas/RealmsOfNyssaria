import { applyPendingBattleBuff } from '@/lib/battle/applyPendingBattleBuff'
import { applyPendingBattleDot } from '@/lib/battle/applyPendingBattleDot'
import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import { clearBattleDotsOnFightEnd } from '@/lib/battle/clearBattleDotsOnFightEnd'
import { dropNonTransferableMonsterTargetedBattleBuffs } from '@/lib/battle/dropNonTransferableMonsterTargetedBattleBuffs'
import { dropMonsterTargetedBattleBuffs } from '@/lib/battle/dropMonsterTargetedBattleBuffs'
import { interruptActiveBattleChannel } from '@/lib/battle/interruptActiveBattleChannel'
import { refreshBattleBuffedCombatants } from '@/lib/battle/refreshBattleBuffedCombatants'
import { resolveActiveBattleDotTick } from '@/lib/battle/resolveActiveBattleDotTick'
import { resolveBattleActorHit } from '@/lib/battle/resolveBattleActorHit'
import { resolveBattleCastStart } from '@/lib/battle/resolveBattleCastStart'
import { resolveBattleChannelTick } from '@/lib/battle/resolveBattleChannelTick'
import { applyOneBattleConsumableUse } from '@/lib/battle/applyOneBattleConsumableUse'
import { refreshBattleConsumableNextCheck } from '@/lib/battle/refreshBattleConsumableNextCheck'
import { scheduleNextCombatAction } from '@/lib/battle/scheduleNextCombatAction'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleSimulationStep } from '@/types/battle/battleSimulationStep'
import type { RunBattleSimulationArgs } from '@/types/battle/runBattleSimulationArgs'

function scheduleActor(args: {
  simulation: RunBattleSimulationArgs
  actor: BattleActorRuntime
  source: BattleAttacker
  nowMs: number
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
}): void {
  scheduleNextCombatAction({
    actor: args.actor,
    nowMs: args.nowMs,
    skillsById: args.simulation.skillsById,
    globalCooldownMs: args.simulation.globalCooldownMs,
    activeDots: args.dots,
    activeBuffs: args.buffs,
    source: args.source,
  })
}

function finishFightIfNeeded(args: {
  simulation: RunBattleSimulationArgs
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
}): boolean {
  if (args.monster.hp <= 0) {
    clearBattleActorPendingAction(args.monster)
    interruptActiveBattleChannel(args.character, args.at)
    clearBattleDotsOnFightEnd({
      dots: args.dots,
      skillsById: args.simulation.skillsById,
      characterWon: true,
    })
    dropNonTransferableMonsterTargetedBattleBuffs(args.buffs, args.simulation.skillsById)
    return true
  }

  if (args.character.hp <= 0) {
    clearBattleActorPendingAction(args.character)
    interruptActiveBattleChannel(args.monster, args.at)
    clearBattleDotsOnFightEnd({
      dots: args.dots,
      skillsById: args.simulation.skillsById,
      characterWon: false,
    })
    dropMonsterTargetedBattleBuffs(args.buffs)
    return true
  }

  return false
}

/** Resolves one scheduled combat step and queues the acting side's next action. */
export function resolveBattleSimulationStep(args: {
  simulation: RunBattleSimulationArgs
  character: BattleActorRuntime
  monster: BattleActorRuntime
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
  upcoming: BattleSimulationStep
  events: BattleEvent[]
}): void {
  refreshBattleBuffedCombatants({
    character: args.character,
    monster: args.monster,
    buffs: args.buffs,
    nowMs: args.upcoming.at,
  })

  if (args.upcoming.kind === 'consumable' && args.simulation.consumables) {
    applyOneBattleConsumableUse({
      sim: args.simulation.consumables,
      character: args.character,
      at: args.upcoming.at,
      battleIndex: args.simulation.battleIndex,
      monsterHp: args.monster.hp,
      events: args.events,
    })
    return
  }

  if (args.upcoming.kind === 'dotTick') {
    resolveActiveBattleDotTick({
      simulation: args.simulation,
      character: args.character,
      monster: args.monster,
      dots: args.dots,
      dotIndex: args.upcoming.dotIndex,
      at: args.upcoming.at,
      events: args.events,
    })
    if (args.monster.hp <= 0) {
      dropNonTransferableMonsterTargetedBattleBuffs(args.buffs, args.simulation.skillsById)
    }
    if (args.simulation.consumables) {
      refreshBattleConsumableNextCheck({
        sim: args.simulation.consumables,
        character: args.character,
        at: args.upcoming.at,
      })
    }
    return
  }

  if (args.upcoming.kind !== 'character' && args.upcoming.kind !== 'monster') {
    return
  }

  const attackerKind = args.upcoming.kind
  const actor = attackerKind === 'character' ? args.character : args.monster

  if (actor.pendingPhase === 'castStart' && actor.pendingSkill) {
    resolveBattleCastStart({
      actor,
      attacker: attackerKind,
      character: args.character,
      monster: args.monster,
      at: args.upcoming.at,
      battleIndex: args.simulation.battleIndex,
      events: args.events,
      globalCooldownMs: args.simulation.globalCooldownMs,
    })
    return
  }

  if (actor.pendingPhase === 'channelTick' && actor.pendingSkill) {
    resolveBattleChannelTick({
      simulation: args.simulation,
      attacker: attackerKind,
      character: args.character,
      monster: args.monster,
      at: args.upcoming.at,
      events: args.events,
    })

    if (args.monster.hp <= 0 || args.character.hp <= 0) {
      clearBattleDotsOnFightEnd({
        dots: args.dots,
        skillsById: args.simulation.skillsById,
        characterWon: args.monster.hp <= 0 && args.character.hp > 0,
      })
      if (args.monster.hp <= 0) {
        dropNonTransferableMonsterTargetedBattleBuffs(args.buffs, args.simulation.skillsById)
      } else {
        dropMonsterTargetedBattleBuffs(args.buffs)
      }
    } else if (actor.pendingPhase !== 'channelTick') {
      scheduleActor({
        simulation: args.simulation,
        actor,
        source: attackerKind,
        nowMs: args.upcoming.at,
        dots: args.dots,
        buffs: args.buffs,
      })
    }
    return
  }

  if (actor.pendingSkill?.skillType === 'dot') {
    applyPendingBattleDot({
      source: attackerKind,
      actor,
      character: args.character,
      monster: args.monster,
      skill: actor.pendingSkill,
      at: args.upcoming.at,
      battleIndex: args.simulation.battleIndex,
      dots: args.dots,
      events: args.events,
      globalCooldownMs: args.simulation.globalCooldownMs,
    })
    scheduleActor({
      simulation: args.simulation,
      actor,
      source: attackerKind,
      nowMs: args.upcoming.at,
      dots: args.dots,
      buffs: args.buffs,
    })
    return
  }

  if (actor.pendingSkill?.skillType === 'buff') {
    applyPendingBattleBuff({
      source: attackerKind,
      actor,
      character: args.character,
      monster: args.monster,
      skill: actor.pendingSkill,
      at: args.upcoming.at,
      battleIndex: args.simulation.battleIndex,
      buffs: args.buffs,
      events: args.events,
      globalCooldownMs: args.simulation.globalCooldownMs,
    })
    scheduleActor({
      simulation: args.simulation,
      actor,
      source: attackerKind,
      nowMs: args.upcoming.at,
      dots: args.dots,
      buffs: args.buffs,
    })
    return
  }

  resolveBattleActorHit({
    simulation: args.simulation,
    attacker: attackerKind,
    character: args.character,
    monster: args.monster,
    at: args.upcoming.at,
    dots: args.dots,
    buffs: args.buffs,
    events: args.events,
  })

  if (
    finishFightIfNeeded({
      simulation: args.simulation,
      character: args.character,
      monster: args.monster,
      at: args.upcoming.at,
      dots: args.dots,
      buffs: args.buffs,
    })
  ) {
    return
  }

  scheduleActor({
    simulation: args.simulation,
    actor,
    source: attackerKind,
    nowMs: args.upcoming.at,
    dots: args.dots,
    buffs: args.buffs,
  })

  if (args.simulation.consumables) {
    refreshBattleConsumableNextCheck({
      sim: args.simulation.consumables,
      character: args.character,
      at: args.upcoming.at,
    })
  }
}
