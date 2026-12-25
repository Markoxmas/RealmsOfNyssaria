import { isSkillCooldownStartEvent } from '@/lib/battle/isSkillCooldownStartEvent'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { Skill } from '@/types/skills/skill'

/** Rebuilds character cooldown and GCD timers from skill events up to nowMs. */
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

    if (skill.skillType === 'physical-attack' || skill.skillType === 'dot') {
      gcdReadyAt = event.at + args.globalCooldownMs
      busyUntil = event.at
    } else if (event.kind === 'castStart' && event.castEndsAt !== undefined) {
      busyUntil = event.castEndsAt
    }
  }

  return { skillReadyAtById, gcdReadyAt, busyUntil }
}
