import { cloneActiveBattleBuffs } from '@/lib/battle/cloneActiveBattleBuffs'
import { cloneActiveBattleChannels } from '@/lib/battle/cloneActiveBattleChannels'
import { cloneActiveBattleDots } from '@/lib/battle/cloneActiveBattleDots'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { hasPendingBattleDotTicks } from '@/lib/battle/hasPendingBattleDotTicks'
import { logBattlePlanToConsole } from '@/lib/battle/logBattlePlanToConsole'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'
import { pickNextBattleSimulationStep } from '@/lib/battle/pickNextBattleSimulationStep'
import { refreshBattleBuffedCombatants } from '@/lib/battle/refreshBattleBuffedCombatants'
import { resolveBattleSimulationStep } from '@/lib/battle/resolveBattleSimulationStep'
import { restorePendingBattleChannel } from '@/lib/battle/restorePendingBattleChannel'
import { refreshBattleConsumableNextCheck } from '@/lib/battle/refreshBattleConsumableNextCheck'
import { scheduleNextCombatAction } from '@/lib/battle/scheduleNextCombatAction'
import { snapshotBattleSkillRuntimeState } from '@/lib/battle/snapshotBattleSkillRuntimeState'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleChannel } from '@/types/battle/activeBattleChannel'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleResult } from '@/types/battle/battleResult'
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

function restoreActorChannel(args: {
  actor: BattleActorRuntime
  source: BattleAttacker
  channels: ActiveBattleChannel[]
  skillsById: RunBattleSimulationArgs['skillsById']
}): boolean {
  const channel = args.channels.find((entry) => entry.source === args.source)
  if (!channel) {
    return false
  }

  restorePendingBattleChannel({
    actor: args.actor,
    channel,
    skillsById: args.skillsById,
  })
  return args.actor.pendingPhase === 'channelTick'
}

function resolveStartingBuffs(args: RunBattleSimulationArgs): ActiveBattleBuff[] {
  if (args.activeBuffs) {
    return cloneActiveBattleBuffs(args.activeBuffs)
  }

  return [
    ...cloneActiveBattleBuffs(args.characterSkillState?.activeBuffs),
    ...cloneActiveBattleBuffs(args.characterSkillState?.transferableMonsterBuffs),
  ]
}

function resolveStartingDots(args: RunBattleSimulationArgs): ActiveBattleDot[] {
  if (args.activeDots) {
    return cloneActiveBattleDots(args.activeDots)
  }

  return cloneActiveBattleDots(args.characterSkillState?.transferableDots)
}

/** Event-by-event fight: schedule each side's next action, then resolve the sooner step. */
export function runBattleSimulation(args: RunBattleSimulationArgs): BattleResult {
  const character = createBattleActorRuntime({
    combatant: args.character,
    startedAt: args.startedAt,
    skillsById: args.skillsById,
    skillState: args.characterSkillState,
  })
  const monster = createBattleActorRuntime({
    combatant: args.monster,
    startedAt: args.startedAt,
    skillsById: args.skillsById,
  })
  const dots = resolveStartingDots(args)
  const channels = cloneActiveBattleChannels(args.activeChannels)
  const buffs = resolveStartingBuffs(args)

  refreshBattleBuffedCombatants({
    character,
    monster,
    buffs,
    nowMs: args.startedAt,
  })

  if (
    !restoreActorChannel({
      actor: character,
      source: 'character',
      channels,
      skillsById: args.skillsById,
    })
  ) {
    scheduleActor({
      simulation: args,
      actor: character,
      source: 'character',
      nowMs: args.startedAt,
      dots,
      buffs,
    })
  }

  if (
    !restoreActorChannel({
      actor: monster,
      source: 'monster',
      channels,
      skillsById: args.skillsById,
    })
  ) {
    scheduleActor({
      simulation: args,
      actor: monster,
      source: 'monster',
      nowMs: args.startedAt,
      dots,
      buffs,
    })
  }

  if (args.consumables) {
    refreshBattleConsumableNextCheck({
      sim: args.consumables,
      character,
      at: args.startedAt,
    })
  }

  const events: BattleEvent[] = []
  let endedAt = args.startedAt
  const maxFightDurationMs = args.maxFightDurationMs
  let hitFightTimeLimit = false

  while (
    character.hp > 0 &&
    monster.hp > 0 &&
    events.length < maxBattleEvents &&
    (character.pendingDamageAt !== null ||
      monster.pendingDamageAt !== null ||
      hasPendingBattleDotTicks(dots) ||
      (args.consumables?.nextCheckAt !== null &&
        args.consumables?.nextCheckAt !== undefined &&
        Number.isFinite(args.consumables.nextCheckAt)))
  ) {
    const upcoming = pickNextBattleSimulationStep({
      character,
      monster,
      dots,
      consumables: args.consumables,
    })

    if (!upcoming || !Number.isFinite(upcoming.at)) {
      break
    }

    if (
      maxFightDurationMs !== undefined &&
      upcoming.at - args.startedAt > maxFightDurationMs
    ) {
      endedAt = args.startedAt + maxFightDurationMs
      hitFightTimeLimit = true
      break
    }

    resolveBattleSimulationStep({
      simulation: args,
      character,
      monster,
      dots,
      buffs,
      upcoming,
      events,
    })
    endedAt = upcoming.at

    if (
      maxFightDurationMs !== undefined &&
      endedAt - args.startedAt >= maxFightDurationMs
    ) {
      endedAt = args.startedAt + maxFightDurationMs
      hitFightTimeLimit = true
      break
    }
  }

  let outcome: BattleResult['outcome']
  if (monster.hp <= 0 && character.hp > 0) {
    outcome = 'characterWon'
  } else if (character.hp <= 0) {
    outcome = 'monsterWon'
  } else if (hitFightTimeLimit) {
    outcome = 'timeLimitReached'
  } else {
    outcome = 'maxEventsReached'
  }

  const result: BattleResult = {
    events,
    startedAt: args.startedAt,
    endedAt,
    characterHp: character.hp,
    characterResource: character.resource,
    characterShield: character.shield,
    monsterHp: monster.hp,
    outcome,
    characterSkillState: snapshotBattleSkillRuntimeState({
      actor: character,
      buffs,
      dots,
      endedAt,
      skillsById: args.skillsById,
      characterWon: outcome === 'characterWon',
    }),
  }

  logBattlePlanToConsole({
    battleIndex: args.battleIndex,
    startedAt: result.startedAt,
    endedAt: result.endedAt,
    outcome: result.outcome,
    events: result.events,
  })

  return result
}
