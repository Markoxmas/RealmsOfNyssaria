import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'
import { calculateActorSkillBaseDamage } from '@/lib/battle/calculateActorSkillBaseDamage'
import { clearBattleDotsOnFightEnd } from '@/lib/battle/clearBattleDotsOnFightEnd'
import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import { interruptActiveBattleChannel } from '@/lib/battle/interruptActiveBattleChannel'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { RunBattleSimulationArgs } from '@/types/battle/runBattleSimulationArgs'
import type { Skill } from '@/types/skills/skill'

/** Resolves one DoT pulse, then drops the effect after its last tick. */
export function resolveActiveBattleDotTick(args: {
  simulation: RunBattleSimulationArgs
  character: BattleActorRuntime
  monster: BattleActorRuntime
  dots: ActiveBattleDot[]
  dotIndex: number
  at: number
  events: BattleEvent[]
}): void {
  const dot = args.dots[args.dotIndex]
  if (!dot) {
    return
  }

  const skill: Skill | undefined = args.simulation.skillsById[dot.skillId]
  if (!skill || skill.skillType !== 'dot') {
    args.dots.splice(args.dotIndex, 1)
    return
  }

  if (dot.source === 'character') {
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
        kind: 'dotTick',
        dotExpiresAt: dot.expiresAt,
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
        kind: 'dotTick',
        dotExpiresAt: dot.expiresAt,
      }),
    )
  }

  dot.nextTickIndex += 1
  if (dot.nextTickIndex > dot.tickCount) {
    args.dots.splice(args.dotIndex, 1)
  }

  if (args.monster.hp <= 0 || args.character.hp <= 0) {
    if (args.monster.hp <= 0) {
      clearBattleActorPendingAction(args.monster)
      interruptActiveBattleChannel(args.character, args.at)
    } else {
      clearBattleActorPendingAction(args.character)
      interruptActiveBattleChannel(args.monster, args.at)
    }

    clearBattleDotsOnFightEnd({
      dots: args.dots,
      skillsById: args.simulation.skillsById,
      characterWon: args.monster.hp <= 0 && args.character.hp > 0,
    })
  }
}
