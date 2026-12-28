import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'
import { calculateActorSkillBaseDamage } from '@/lib/battle/calculateActorSkillBaseDamage'
import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import { getDotTickAtMs } from '@/lib/battle/getDotTickAtMs'
import { interruptActiveBattleChannel } from '@/lib/battle/interruptActiveBattleChannel'
import { spendBattleSkillResource } from '@/lib/battle/spendBattleSkillResource'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { RunBattleSimulationArgs } from '@/types/battle/runBattleSimulationArgs'

/** Resolves one channel pulse, then queues the next tick or ends the channel. */
export function resolveBattleChannelTick(args: {
  simulation: RunBattleSimulationArgs
  attacker: BattleAttacker
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  events: BattleEvent[]
}): void {
  const actor = args.attacker === 'character' ? args.character : args.monster
  const skill = actor.pendingSkill
  const startedAt = actor.pendingSkillStartedAt
  const tickIndex = actor.pendingChannelTickIndex

  if (!skill || skill.skillType !== 'channeling-spell' || startedAt === null || tickIndex === null) {
    clearBattleActorPendingAction(actor)
    return
  }

  if (args.attacker === 'character') {
    const outgoing = args.simulation.rollCharacterSkillDamage(
      args.character.combatant,
      skill,
      calculateActorSkillBaseDamage(args.character, skill),
    )
    const incoming = args.simulation.applyHitToMonster({
      rawDamage: outgoing.damage,
      hp: args.monster.hp,
      monster: args.monster.combatant,
    })

    args.monster.hp = incoming.hp
    const bloodsuck = applyBloodsuckHeal({
      hp: args.character.hp,
      maxHp: args.character.combatant.maxHp,
      damageDealt: incoming.damage,
      bloodsuck: args.character.combatant.bloodsuck,
    })
    args.character.hp = bloodsuck.hp

    if (tickIndex === 1) {
      spendBattleSkillResource(args.character, skill)
    }

    args.events.push(
      createBattlePlaybackEvent({
        at: args.at,
        battleIndex: args.simulation.battleIndex,
        attacker: 'character',
        damage: incoming.damage,
        characterHp: args.character.hp,
        characterMaxHp: args.character.combatant.maxHp,
        ...battlePlaybackCharacterResourceFields(args.character),
        characterShield: args.character.shield,
        monsterHp: args.monster.hp,
        isCrit: outgoing.isCrit,
        isBlocked: incoming.isBlocked,
        heal: bloodsuck.heal,
        skillId: skill.id,
        kind: 'channelTick',
      }),
    )
  } else {
    const rawDamage = args.simulation.rollMonsterSkillDamage(
      args.monster.combatant,
      skill,
      calculateActorSkillBaseDamage(args.monster, skill),
    )
    const incoming = args.simulation.applyHitToCharacter({
      rawDamage,
      hp: args.character.hp,
      shield: args.character.shield,
      character: args.character.combatant,
    })

    args.character.hp = incoming.hp
    args.character.shield = incoming.shield

    args.events.push(
      createBattlePlaybackEvent({
        at: args.at,
        battleIndex: args.simulation.battleIndex,
        attacker: 'monster',
        damage: incoming.damage,
        characterHp: args.character.hp,
        characterMaxHp: args.character.combatant.maxHp,
        ...battlePlaybackCharacterResourceFields(args.character),
        characterShield: args.character.shield,
        monsterHp: args.monster.hp,
        isCrit: false,
        isBlocked: incoming.isBlocked,
        heal: 0,
        skillId: skill.id,
        kind: 'channelTick',
      }),
    )
  }

  if (args.monster.hp <= 0 || args.character.hp <= 0) {
    interruptActiveBattleChannel(args.character, args.at)
    interruptActiveBattleChannel(args.monster, args.at)
    return
  }

  const nextTickIndex = tickIndex + 1
  if (nextTickIndex > skill.tickCount) {
    clearBattleActorPendingAction(actor)
    return
  }

  actor.pendingChannelTickIndex = nextTickIndex
  actor.pendingDamageAt = getDotTickAtMs({
    appliedAt: startedAt,
    duration: skill.duration,
    tickCount: skill.tickCount,
    tickIndex: nextTickIndex,
  })
}
