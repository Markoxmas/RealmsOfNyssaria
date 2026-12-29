import { getActiveBattleBuffsFromEvents } from '@/lib/battle/getActiveBattleBuffsFromEvents'
import { getActiveBattleDotsFromEvents } from '@/lib/battle/getActiveBattleDotsFromEvents'
import { isSkillTransferToNextTarget } from '@/lib/skills/isSkillTransferToNextTarget'
import { isSkillCooldownStartEvent } from '@/lib/battle/isSkillCooldownStartEvent'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { Skill } from '@/types/skills/skill'

function getLastEventAtOrBefore(events: BattleEvent[], nowMs: number): BattleEvent | undefined {
  let last: BattleEvent | undefined

  for (const event of events) {
    if (event.at > nowMs) {
      break
    }
    last = event
  }

  return last
}

/** Rebuilds character cooldown, GCD timers, and remaining self-buffs from events up to nowMs. */
export function getCharacterSkillRuntimeStateFromEvents(args: {
  events: BattleEvent[]
  nowMs: number
  skillsById: Record<string, Skill>
  globalCooldownMs: number
}): BattleSkillRuntimeState {
  const skillReadyAtById: Record<string, number> = {}
  let gcdReadyAt = 0
  let busyUntil = 0

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.attacker !== 'character' || !event.skillId) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || !isSkillCooldownStartEvent(event, args.skillsById)) {
      continue
    }

    skillReadyAtById[event.skillId] = event.at + skill.cooldown

    if (
      skill.skillType === 'physical-attack' ||
      skill.skillType === 'dot' ||
      skill.skillType === 'buff'
    ) {
      gcdReadyAt = event.at + args.globalCooldownMs
      busyUntil = event.at
    } else if (event.kind === 'castStart' && event.castEndsAt !== undefined) {
      busyUntil = event.castEndsAt
    }
  }

  const activeBuffs = getActiveBattleBuffsFromEvents({
    events: args.events,
    nowMs: args.nowMs,
    skillsById: args.skillsById,
  })

  const state: BattleSkillRuntimeState = {
    skillReadyAtById,
    gcdReadyAt,
    busyUntil,
    activeBuffs: activeBuffs.filter((buff) => buff.target === 'character'),
  }

  const lastEvent = getLastEventAtOrBefore(args.events, args.nowMs)
  const isBetweenBattles =
    lastEvent !== undefined &&
    lastEvent.monsterHp <= 0 &&
    lastEvent.characterHp > 0

  if (!isBetweenBattles) {
    return state
  }

  const transferableDots = getActiveBattleDotsFromEvents({
    events: args.events,
    nowMs: args.nowMs,
    battleIndex: lastEvent.battleIndex,
    skillsById: args.skillsById,
  }).filter((dot) => isSkillTransferToNextTarget(args.skillsById[dot.skillId]))

  const transferableMonsterBuffs = activeBuffs.filter(
    (buff) =>
      buff.target === 'monster' && isSkillTransferToNextTarget(args.skillsById[buff.skillId]),
  )

  if (transferableDots.length > 0) {
    state.transferableDots = transferableDots
  }

  if (transferableMonsterBuffs.length > 0) {
    state.transferableMonsterBuffs = transferableMonsterBuffs
  }

  return state
}