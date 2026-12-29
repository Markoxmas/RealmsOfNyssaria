import { isSkillTransferToNextTarget } from '@/lib/skills/isSkillTransferToNextTarget'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { Skill } from '@/types/skills/skill'

function isActiveDotAt(dot: ActiveBattleDot, atMs: number): boolean {
  return dot.expiresAt > atMs && dot.nextTickIndex <= dot.tickCount
}

function isActiveBuffAt(buff: ActiveBattleBuff, atMs: number): boolean {
  return buff.expiresAt > atMs
}

/** DoTs still ticking on the monster that should start on the next fight target. */
export function snapshotTransferableBattleDots(args: {
  dots: ActiveBattleDot[]
  endedAt: number
  skillsById: Record<string, Skill>
}): ActiveBattleDot[] {
  return args.dots
    .filter(
      (dot) =>
        dot.source === 'character' &&
        isSkillTransferToNextTarget(args.skillsById[dot.skillId]) &&
        isActiveDotAt(dot, args.endedAt),
    )
    .map((dot) => ({ ...dot }))
}

/** Enemy debuffs still active that should carry to the next monster. */
export function snapshotTransferableMonsterBattleBuffs(args: {
  buffs: ActiveBattleBuff[]
  endedAt: number
  skillsById: Record<string, Skill>
}): ActiveBattleBuff[] {
  return args.buffs
    .filter(
      (buff) =>
        buff.target === 'monster' &&
        isSkillTransferToNextTarget(args.skillsById[buff.skillId]) &&
        isActiveBuffAt(buff, args.endedAt),
    )
    .map((buff) => ({ ...buff }))
}