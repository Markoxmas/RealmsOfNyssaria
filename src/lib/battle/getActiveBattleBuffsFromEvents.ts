import { createActiveBattleBuff } from '@/lib/battle/createActiveBattleBuff'
import { dropNonTransferableMonsterTargetedBattleBuffs } from '@/lib/battle/dropNonTransferableMonsterTargetedBattleBuffs'
import { dropMonsterTargetedBattleBuffs } from '@/lib/battle/dropMonsterTargetedBattleBuffs'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

function findBuffIndex(
  buffs: ActiveBattleBuff[],
  skillId: string,
  source: ActiveBattleBuff['source'],
): number {
  return buffs.findIndex((buff) => buff.skillId === skillId && buff.source === source)
}

/**
 * Rebuilds buffs still active at nowMs.
 * Character-targeted buffs persist across kills; monster-targeted buffs end with that fight.
 */
export function getActiveBattleBuffsFromEvents(args: {
  events: BattleEvent[]
  nowMs: number
  skillsById: Record<string, Skill>
}): ActiveBattleBuff[] {
  const buffs: ActiveBattleBuff[] = []

  for (const event of args.events) {
    if (event.at > args.nowMs) {
      break
    }

    if (event.monsterHp <= 0) {
      dropNonTransferableMonsterTargetedBattleBuffs(buffs, args.skillsById)
    }

    if (event.characterHp <= 0) {
      dropMonsterTargetedBattleBuffs(buffs)
    }

    if (event.kind !== 'buffApply' || !event.skillId) {
      continue
    }

    const skill = args.skillsById[event.skillId]
    if (!skill || skill.skillType !== 'buff') {
      continue
    }

    const existingIndex = findBuffIndex(buffs, skill.id, event.attacker)
    if (existingIndex >= 0) {
      buffs.splice(existingIndex, 1)
    }

    buffs.push(
      createActiveBattleBuff({
        skill,
        source: event.attacker,
        appliedAt: event.at,
      }),
    )
  }

  return buffs.filter((buff) => buff.expiresAt > args.nowMs)
}
