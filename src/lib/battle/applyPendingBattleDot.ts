import { commitBattleSkillUse } from '@/lib/battle/commitBattleSkillUse'
import { spendBattleSkillResource } from '@/lib/battle/spendBattleSkillResource'
import { createActiveBattleDot } from '@/lib/battle/createActiveBattleDot'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { DotSkill } from '@/types/skills/skill'

/** Applies a DoT with no immediate damage and records the playback event. */
export function applyPendingBattleDot(args: {
  source: BattleAttacker
  actor: BattleActorRuntime
  character: BattleActorRuntime
  monster: BattleActorRuntime
  skill: DotSkill
  at: number
  battleIndex: number
  dots: ActiveBattleDot[]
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

  const expiresAt = args.at + args.skill.duration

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
      kind: 'dotApply',
      dotExpiresAt: expiresAt,
    }),
  )

  args.dots.push(
    createActiveBattleDot({
      skill: args.skill,
      source: args.source,
      appliedAt: args.at,
    }),
  )
}
