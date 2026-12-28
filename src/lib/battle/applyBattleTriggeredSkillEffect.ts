import { createActiveBattleBuff } from '@/lib/battle/createActiveBattleBuff'
import { createActiveBattleDot } from '@/lib/battle/createActiveBattleDot'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import { getActiveDotExpiresAtBySkillId } from '@/lib/battle/getActiveDotExpiresAtBySkillId'
import { refreshBattleBuffedCombatants } from '@/lib/battle/refreshBattleBuffedCombatants'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BuffSkill, DotSkill, Skill } from '@/types/skills/skill'

function findBuffIndex(
  buffs: ActiveBattleBuff[],
  skillId: string,
  source: BattleAttacker,
): number {
  return buffs.findIndex((buff) => buff.skillId === skillId && buff.source === source)
}

/** Applies a proc dot/buff without loadout cooldown or GCD. Returns false when still active. */
export function applyBattleTriggeredSkillEffect(args: {
  source: BattleAttacker
  procSkill: DotSkill | BuffSkill
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  battleIndex: number
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
  events: BattleEvent[]
  triggeredBySkillId: string
}): boolean {
  const activeDots = getActiveDotExpiresAtBySkillId({
    dots: args.dots,
    source: args.source,
    nowMs: args.at,
  })

  if (args.procSkill.skillType === 'dot') {
    if ((activeDots[args.procSkill.id] ?? 0) > args.at) {
      return false
    }

    const expiresAt = args.at + args.procSkill.duration

    args.events.push(
      createBattlePlaybackEvent({
        at: args.at,
        battleIndex: args.battleIndex,
        attacker: args.source,
        damage: 0,
        characterHp: args.character.hp,
        characterMaxHp: args.character.combatant.maxHp,
        ...battlePlaybackCharacterResourceFields(args.character),
        characterShield: args.character.shield,
        monsterHp: args.monster.hp,
        isCrit: false,
        isBlocked: false,
        heal: 0,
        skillId: args.procSkill.id,
        kind: 'dotApply',
        dotExpiresAt: expiresAt,
        triggeredBySkillId: args.triggeredBySkillId,
      }),
    )

    args.dots.push(
      createActiveBattleDot({
        skill: args.procSkill,
        source: args.source,
        appliedAt: args.at,
      }),
    )

    return true
  }

  const existingBuff = args.buffs[findBuffIndex(args.buffs, args.procSkill.id, args.source)]
  if (existingBuff && existingBuff.expiresAt > args.at) {
    return false
  }

  const nextBuff = createActiveBattleBuff({
    skill: args.procSkill,
    source: args.source,
    appliedAt: args.at,
  })
  const existingIndex = findBuffIndex(args.buffs, args.procSkill.id, args.source)
  if (existingIndex >= 0) {
    args.buffs.splice(existingIndex, 1)
  }
  args.buffs.push(nextBuff)

  refreshBattleBuffedCombatants({
    character: args.character,
    monster: args.monster,
    buffs: args.buffs,
    nowMs: args.at,
  })

  args.events.push(
    createBattlePlaybackEvent({
      at: args.at,
      battleIndex: args.battleIndex,
      attacker: args.source,
      damage: 0,
      characterHp: args.character.hp,
      characterMaxHp: args.character.combatant.maxHp,
      ...battlePlaybackCharacterResourceFields(args.character),
      characterShield: args.character.shield,
      monsterHp: args.monster.hp,
      isCrit: false,
      isBlocked: false,
      heal: 0,
      skillId: args.procSkill.id,
      kind: 'buffApply',
      buffExpiresAt: nextBuff.expiresAt,
      triggeredBySkillId: args.triggeredBySkillId,
    }),
  )

  return true
}

export function isBattleProcSkill(skill: Skill): skill is DotSkill | BuffSkill {
  return skill.skillType === 'dot' || skill.skillType === 'buff'
}