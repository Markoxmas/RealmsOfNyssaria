import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import type { BattleDotPlayback, BattleDotPlaybackState } from '@/types/battle/battleDotPlayback'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

function toPlayback(skill: Skill, remainingMs: number): BattleDotPlayback | null {
  if (formatSkillCooldownSeconds(remainingMs) === null) {
    return null
  }

  return {
    skillId: skill.id,
    skillName: skill.name,
    icon: skill.icon,
    remainingMs,
  }
}

/** Active DoT icons and remaining duration for each combatant in the current fight. */
export function getBattleDotPlaybackState(args: {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  skillsById: Record<string, Skill>
  isComplete: boolean
  isBetweenBattles: boolean
}): BattleDotPlaybackState {
  const empty: BattleDotPlaybackState = { characterDots: [], monsterDots: [] }

  if (args.isComplete || args.isBetweenBattles) {
    return empty
  }

  const active = new Map<
    string,
    { skill: Skill; source: BattleEvent['attacker']; expiresAt: number }
  >()

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.battleIndex !== args.battleIndex || !event.skillId) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || skill.skillType !== 'dot') {
      continue
    }

    const key = `${event.attacker}:${skill.id}`

    if (event.kind === 'dotApply' && event.dotExpiresAt !== undefined) {
      active.set(key, {
        skill,
        source: event.attacker,
        expiresAt: event.dotExpiresAt,
      })
      continue
    }

    if (
      event.kind === 'dotTick' &&
      event.dotExpiresAt !== undefined &&
      args.nowMs >= event.dotExpiresAt
    ) {
      active.delete(key)
    }
  }

  const characterDots: BattleDotPlayback[] = []
  const monsterDots: BattleDotPlayback[] = []

  for (const entry of active.values()) {
    const playback = toPlayback(entry.skill, entry.expiresAt - args.nowMs)
    if (!playback) {
      continue
    }

    if (entry.source === 'character') {
      monsterDots.push(playback)
    } else {
      characterDots.push(playback)
    }
  }

  return { characterDots, monsterDots }
}
