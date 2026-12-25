import { applyPendingBattleDot } from '@/lib/battle/applyPendingBattleDot'
import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import { cloneActiveBattleChannels } from '@/lib/battle/cloneActiveBattleChannels'
import { cloneActiveBattleDots } from '@/lib/battle/cloneActiveBattleDots'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { hasPendingBattleDotTicks } from '@/lib/battle/hasPendingBattleDotTicks'
import { interruptActiveBattleChannel } from '@/lib/battle/interruptActiveBattleChannel'
import { logBattlePlanToConsole } from '@/lib/battle/logBattlePlanToConsole'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'
import { pickNextBattleSimulationStep } from '@/lib/battle/pickNextBattleSimulationStep'
import { resolveActiveBattleDotTick } from '@/lib/battle/resolveActiveBattleDotTick'
import { resolveBattleActorHit } from '@/lib/battle/resolveBattleActorHit'
import { resolveBattleCastStart } from '@/lib/battle/resolveBattleCastStart'
import { resolveBattleChannelTick } from '@/lib/battle/resolveBattleChannelTick'
import { restorePendingBattleChannel } from '@/lib/battle/restorePendingBattleChannel'
import { scheduleNextCombatAction } from '@/lib/battle/scheduleNextCombatAction'
import { snapshotBattleSkillRuntimeState } from '@/lib/battle/snapshotBattleSkillRuntimeState'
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
}): void {
  scheduleNextCombatAction({
    actor: args.actor,
    nowMs: args.nowMs,
    skillsById: args.simulation.skillsById,
    globalCooldownMs: args.simulation.globalCooldownMs,
    activeDots: args.dots,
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
  const dots = cloneActiveBattleDots(args.activeDots)
  const channels = cloneActiveBattleChannels(args.activeChannels)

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
    })
  }

  const events: BattleEvent[] = []
  let endedAt = args.startedAt

  while (
    character.hp > 0 &&
    monster.hp > 0 &&
    events.length < maxBattleEvents &&
    (character.pendingDamageAt !== null ||
      monster.pendingDamageAt !== null ||
      hasPendingBattleDotTicks(dots))
  ) {
    const upcoming = pickNextBattleSimulationStep({ character, monster, dots })

    if (!upcoming || !Number.isFinite(upcoming.at)) {
      break
    }

    if (upcoming.kind === 'dotTick') {
      resolveActiveBattleDotTick({
        simulation: args,
        character,
        monster,
        dots,
        dotIndex: upcoming.dotIndex,
        at: upcoming.at,
        events,
      })
      endedAt = upcoming.at
      continue
    }

    const actor = upcoming.kind === 'character' ? character : monster

    if (actor.pendingPhase === 'castStart' && actor.pendingSkill) {
      resolveBattleCastStart({
        actor,
        attacker: upcoming.kind,
        character,
        monster,
        at: upcoming.at,
        battleIndex: args.battleIndex,
        events,
        globalCooldownMs: args.globalCooldownMs,
      })
      endedAt = upcoming.at
      continue
    }

    if (actor.pendingPhase === 'channelTick' && actor.pendingSkill) {
      resolveBattleChannelTick({
        simulation: args,
        attacker: upcoming.kind,
        character,
        monster,
        at: upcoming.at,
        events,
      })

      if (monster.hp <= 0 || character.hp <= 0) {
        dots.length = 0
      } else if (actor.pendingPhase !== 'channelTick') {
        scheduleActor({
          simulation: args,
          actor,
          source: upcoming.kind,
          nowMs: upcoming.at,
          dots,
        })
      }

      endedAt = upcoming.at
      continue
    }

    if (actor.pendingSkill?.skillType === 'dot') {
      applyPendingBattleDot({
        source: upcoming.kind,
        actor,
        character,
        monster,
        skill: actor.pendingSkill,
        at: upcoming.at,
        battleIndex: args.battleIndex,
        dots,
        events,
        globalCooldownMs: args.globalCooldownMs,
      })
      scheduleActor({
        simulation: args,
        actor,
        source: upcoming.kind,
        nowMs: upcoming.at,
        dots,
      })
      endedAt = upcoming.at
      continue
    }

    resolveBattleActorHit({
      simulation: args,
      attacker: upcoming.kind,
      character,
      monster,
      at: upcoming.at,
      events,
    })

    if (monster.hp <= 0) {
      clearBattleActorPendingAction(monster)
      interruptActiveBattleChannel(character, upcoming.at)
      dots.length = 0
    } else if (character.hp <= 0) {
      clearBattleActorPendingAction(character)
      interruptActiveBattleChannel(monster, upcoming.at)
      dots.length = 0
    } else {
      scheduleActor({
        simulation: args,
        actor,
        source: upcoming.kind,
        nowMs: upcoming.at,
        dots,
      })
    }

    endedAt = upcoming.at
  }

  let outcome: BattleResult['outcome']
  if (monster.hp <= 0 && character.hp > 0) {
    outcome = 'characterWon'
  } else if (character.hp <= 0) {
    outcome = 'monsterWon'
  } else {
    outcome = 'maxEventsReached'
  }

  const result: BattleResult = {
    events,
    startedAt: args.startedAt,
    endedAt,
    characterHp: character.hp,
    characterShield: character.shield,
    monsterHp: monster.hp,
    outcome,
    characterSkillState: snapshotBattleSkillRuntimeState(character),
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
