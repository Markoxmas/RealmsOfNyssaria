import { applyBattleSkillOnUseTriggers } from '@/lib/battle/applyBattleSkillOnUseTriggers'
import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'
import { calculateActorSkillBaseDamage } from '@/lib/battle/calculateActorSkillBaseDamage'
import { commitBattleSkillUse } from '@/lib/battle/commitBattleSkillUse'
import { spendBattleSkillResource } from '@/lib/battle/spendBattleSkillResource'
import {
  battlePlaybackCharacterResourceFields,
  createBattlePlaybackEvent,
} from '@/lib/battle/createBattlePlaybackEvent'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { RunBattleSimulationArgs } from '@/types/battle/runBattleSimulationArgs'

/** Resolves a pending auto-attack, physical skill, or finished cast. */
export function resolveBattleActorHit(args: {
  simulation: RunBattleSimulationArgs
  attacker: BattleAttacker
  character: BattleActorRuntime
  monster: BattleActorRuntime
  at: number
  dots: ActiveBattleDot[]
  buffs: ActiveBattleBuff[]
  events: BattleEvent[]
}): void {
  if (args.attacker === 'character') {
    const pendingSkill = args.character.pendingSkill
    if (pendingSkill?.skillType === 'physical-attack') {
      commitBattleSkillUse({
        actor: args.character,
        skill: pendingSkill,
        at: args.at,
        globalCooldownMs: args.simulation.globalCooldownMs,
      })
    }
    const outgoing =
      pendingSkill === null
        ? args.simulation.rollCharacterAutoDamage(args.character.combatant)
        : args.simulation.rollCharacterSkillDamage(
            args.character.combatant,
            pendingSkill,
            calculateActorSkillBaseDamage(args.character, pendingSkill),
          )

    const incoming = args.simulation.applyHitToMonster({
      rawDamage: outgoing.damage,
      hp: args.monster.hp,
      monster: args.monster.combatant,
    })

    args.monster.hp = incoming.hp
    if (args.character.pendingSkill === null) {
      args.character.nextAutoAttackAt += args.character.combatant.atkIntervalMs
    }

    const bloodsuck = applyBloodsuckHeal({
      hp: args.character.hp,
      maxHp: args.character.combatant.maxHp,
      damageDealt: incoming.damage,
      bloodsuck: args.character.combatant.bloodsuck,
    })
    args.character.hp = bloodsuck.hp

    if (
      pendingSkill &&
      (pendingSkill.skillType === 'physical-attack' ||
        pendingSkill.skillType === 'casting-spell')
    ) {
      spendBattleSkillResource(args.character, pendingSkill)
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
        skillId: pendingSkill?.id,
        kind: 'hit',
      }),
    )

    if (pendingSkill) {
      applyBattleSkillOnUseTriggers({
        source: 'character',
        usedSkill: pendingSkill,
        character: args.character,
        monster: args.monster,
        at: args.at,
        battleIndex: args.simulation.battleIndex,
        dots: args.dots,
        buffs: args.buffs,
        events: args.events,
        skillsById: args.simulation.skillsById,
        rollProcChance: args.simulation.rollProcChance,
      })
    }
    return
  }

  const pendingSkill = args.monster.pendingSkill
  if (pendingSkill?.skillType === 'physical-attack') {
    commitBattleSkillUse({
      actor: args.monster,
      skill: pendingSkill,
      at: args.at,
      globalCooldownMs: args.simulation.globalCooldownMs,
    })
  }
  const rawDamage =
    pendingSkill === null
      ? args.simulation.rollMonsterAutoDamage(args.monster.combatant)
      : args.simulation.rollMonsterSkillDamage(
          args.monster.combatant,
          pendingSkill,
          calculateActorSkillBaseDamage(args.monster, pendingSkill),
        )

  const incoming = args.simulation.applyHitToCharacter({
    rawDamage,
    hp: args.character.hp,
    shield: args.character.shield,
    character: args.character.combatant,
  })

  args.character.hp = incoming.hp
  args.character.shield = incoming.shield
  if (args.monster.pendingSkill === null) {
    args.monster.nextAutoAttackAt += args.monster.combatant.atkIntervalMs
  }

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
      skillId: pendingSkill?.id,
      kind: 'hit',
    }),
  )

  if (pendingSkill) {
    applyBattleSkillOnUseTriggers({
      source: 'monster',
      usedSkill: pendingSkill,
      character: args.character,
      monster: args.monster,
      at: args.at,
      battleIndex: args.simulation.battleIndex,
      dots: args.dots,
      buffs: args.buffs,
      events: args.events,
      skillsById: args.simulation.skillsById,
      rollProcChance: args.simulation.rollProcChance,
    })
  }
}
