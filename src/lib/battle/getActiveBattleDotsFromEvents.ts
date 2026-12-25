import { createActiveBattleDot } from '@/lib/battle/createActiveBattleDot'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

function findDotIndex(
  dots: ActiveBattleDot[],
  skillId: string,
  source: ActiveBattleDot['source'],
): number {
  return dots.findIndex((dot) => dot.skillId === skillId && dot.source === source)
}

/** Rebuilds DoTs still ticking in the current fight from events up to nowMs. */
export function getActiveBattleDotsFromEvents(args: {
  events: BattleEvent[]
  nowMs: number
  battleIndex: number
  skillsById: Record<string, Skill>
}): ActiveBattleDot[] {
  const dots: ActiveBattleDot[] = []

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.battleIndex !== args.battleIndex) {
      continue
    }

    if (event.monsterHp <= 0 || event.characterHp <= 0) {
      dots.length = 0
      continue
    }

    if (!event.skillId) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || skill.skillType !== 'dot') {
      continue
    }

    if (event.kind === 'dotApply') {
      const existingIndex = findDotIndex(dots, skill.id, event.attacker)
      if (existingIndex >= 0) {
        dots.splice(existingIndex, 1)
      }

      dots.push(
        createActiveBattleDot({
          skill,
          source: event.attacker,
          appliedAt: event.at,
        }),
      )
      continue
    }

    if (event.kind !== 'dotTick') {
      continue
    }

    const index = findDotIndex(dots, skill.id, event.attacker)
    const dot = index >= 0 ? dots[index] : undefined
    if (!dot) {
      continue
    }

    dot.nextTickIndex += 1
    if (dot.nextTickIndex > dot.tickCount) {
      dots.splice(index, 1)
    }
  }

  return dots.filter((dot) => dot.expiresAt > args.nowMs && dot.nextTickIndex <= dot.tickCount)
}
