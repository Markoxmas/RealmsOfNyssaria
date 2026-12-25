import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import { getBattleBuffTarget } from '@/lib/battle/getBattleBuffTarget'
import type { BattleBuffPlayback, BattleBuffPlaybackState } from '@/types/battle/battleBuffPlayback'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

function toPlayback(skill: Skill, remainingMs: number): BattleBuffPlayback | null {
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

/** Active buff icons and remaining duration for each combatant. */
export function getBattleBuffPlaybackState(args: {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  skillsById: Record<string, Skill>
  isComplete: boolean
  isBetweenBattles: boolean
}): BattleBuffPlaybackState {
  const empty: BattleBuffPlaybackState = { characterBuffs: [], monsterBuffs: [] }

  if (args.isComplete) {
    return empty
  }

  const active = new Map<
    string,
    { skill: Skill; target: 'character' | 'monster'; expiresAt: number; battleIndex: number }
  >()

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.monsterHp <= 0) {
      for (const [key, entry] of active) {
        if (entry.target === 'monster') {
          active.delete(key)
        }
      }
    }

    if (event.kind !== 'buffApply' || !event.skillId || event.buffExpiresAt === undefined) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || skill.skillType !== 'buff') {
      continue
    }

    const target = getBattleBuffTarget(skill, event.attacker)
    active.set(`${event.attacker}:${skill.id}`, {
      skill,
      target,
      expiresAt: event.buffExpiresAt,
      battleIndex: event.battleIndex,
    })
  }

  const characterBuffs: BattleBuffPlayback[] = []
  const monsterBuffs: BattleBuffPlayback[] = []

  for (const entry of active.values()) {
    if (entry.expiresAt <= args.nowMs) {
      continue
    }

    if (entry.target === 'monster') {
      if (args.isBetweenBattles || entry.battleIndex !== args.battleIndex) {
        continue
      }
    }

    const playback = toPlayback(entry.skill, entry.expiresAt - args.nowMs)
    if (!playback) {
      continue
    }

    if (entry.target === 'character') {
      characterBuffs.push(playback)
    } else {
      monsterBuffs.push(playback)
    }
  }

  return { characterBuffs, monsterBuffs }
}
