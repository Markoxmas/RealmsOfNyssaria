import { beginPendingBattleCast } from '@/lib/battle/beginPendingBattleCast'
import { commitBattleSkillUse } from '@/lib/battle/commitBattleSkillUse'
import { createBattlePlaybackEvent } from '@/lib/battle/createBattlePlaybackEvent'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'

/** Records a cast-start event and queues the matching damage landing. */
export function resolveBattleCastStart(args: {
  actor: BattleActorRuntime
  attacker: BattleAttacker
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  battleIndex: number
  events: BattleEvent[]
  globalCooldownMs: number
}): void {
  const skill = args.actor.pendingSkill
  if (!skill) {
    return
  }

  commitBattleSkillUse({
    actor: args.actor,
    skill,
    at: args.at,
    globalCooldownMs: args.globalCooldownMs,
  })

  const castEndsAt = (args.actor.pendingSkillStartedAt ?? args.at) + skill.duration
  args.events.push(
    createBattlePlaybackEvent({
      at: args.at,
      battleIndex: args.battleIndex,
      attacker: args.attacker,
      damage: 0,
      characterHp: args.character.hp,
      characterMaxHp: args.character.combatant.maxHp,
      characterShield: args.character.shield,
      monsterHp: args.monster.hp,
      isCrit: false,
      isBlocked: false,
      heal: 0,
      skillId: skill.id,
      kind: 'castStart',
      castEndsAt,
    }),
  )
  beginPendingBattleCast(args.actor)
}
