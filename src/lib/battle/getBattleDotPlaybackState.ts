import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'
import { getActiveBattleDotsFromEvents } from '@/lib/battle/getActiveBattleDotsFromEvents'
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

  const activeDots = getActiveBattleDotsFromEvents({
    events: args.events,
    nowMs: args.nowMs,
    battleIndex: args.battleIndex,
    skillsById: args.skillsById,
  })

  const characterDots: BattleDotPlayback[] = []
  const monsterDots: BattleDotPlayback[] = []

  for (const dot of activeDots) {
    const skill = args.skillsById[dot.skillId]
    if (!skill || skill.skillType !== 'dot') {
      continue
    }

    const playback = toPlayback(skill, dot.expiresAt - args.nowMs)
    if (!playback) {
      continue
    }

    if (dot.source === 'character') {
      monsterDots.push(playback)
    } else {
      characterDots.push(playback)
    }
  }

  return { characterDots, monsterDots }
}