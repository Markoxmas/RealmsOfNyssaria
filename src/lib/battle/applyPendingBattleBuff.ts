import { commitBattleSkillUse } from '@/lib/battle/commitBattleSkillUse'
import { spendBattleSkillResource } from '@/lib/battle/spendBattleSkillResource'
import { createActiveBattleBuff } from '@/lib/battle/createActiveBattleBuff'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import { refreshBattleBuffedCombatants } from '@/lib/battle/refreshBattleBuffedCombatants'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BuffSkill } from '@/types/skills/skill'

function findBuffIndex(
  buffs: ActiveBattleBuff[],
  skillId: string,
  source: BattleAttacker,
): number {
  return buffs.findIndex((buff) => buff.skillId === skillId && buff.source === source)
}

/** Applies a buff with no damage and records the playback event. */
export function applyPendingBattleBuff(args: {
  source: BattleAttacker
  actor: BattleActorRuntime
  character: BattleActorRuntime
  monster: BattleActorRuntime
  skill: BuffSkill
  at: number
  battleIndex: number
  buffs: ActiveBattleBuff[]
  events: BattleEvent[]
  globalCooldownMs: number
}): void {
  commitBattleSkillUse({
    actor: args.actor,
    skill: args.skill,
    at: args.at,
    globalCooldownMs: args.globalCooldownMs,
  })

  spendBattleSkillResource(args.actor, args.skill)

  const nextBuff = createActiveBattleBuff({
    skill: args.skill,
    source: args.source,
    appliedAt: args.at,
  })
  const existingIndex = findBuffIndex(args.buffs, args.skill.id, args.source)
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
      skillId: args.skill.id,
      kind: 'buffApply',
      buffExpiresAt: nextBuff.expiresAt,
    }),
  )
}
