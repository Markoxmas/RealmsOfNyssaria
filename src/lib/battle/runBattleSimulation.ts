import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'
import { beginPendingBattleCast } from '@/lib/battle/beginPendingBattleCast'
import { calculateActorSkillBaseDamage } from '@/lib/battle/calculateActorSkillBaseDamage'
import { clearBattleActorPendingAction } from '@/lib/battle/clearBattleActorPendingAction'
import { createBattleActorRuntime } from '@/lib/battle/createBattleActorRuntime'
import { createBattlePlaybackEvent } from '@/lib/battle/createBattlePlaybackEvent'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'
import { nextBattleEvent } from '@/lib/battle/nextBattleEvent'
import { pendingCombatActionAt } from '@/lib/battle/pendingCombatActionAt'
import { scheduleNextCombatAction } from '@/lib/battle/scheduleNextCombatAction'
import { logBattlePlanToConsole } from '@/lib/battle/logBattlePlanToConsole'
import { snapshotBattleSkillRuntimeState } from '@/lib/battle/snapshotBattleSkillRuntimeState'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleResult } from '@/types/battle/battleResult'
import type { RunBattleSimulationArgs } from '@/types/battle/runBattleSimulationArgs'

/** Event-by-event fight: schedule each side's next hit, then resolve the sooner action. */
export function runBattleSimulation(args: RunBattleSimulationArgs): BattleResult {
  const character = createBattleActorRuntime({
    combatant: args.character,
    startedAt: args.startedAt,
    skillsById: args.skillsById,
    skillState: args.characterSkillState,
  })
  const monster = createBattleActorRuntime({
    combatant: args.monster,
    startedAt: args.startedAt,
    skillsById: args.skillsById,
  })

  scheduleNextCombatAction({
    actor: character,
    nowMs: args.startedAt,
    skillsById: args.skillsById,
    globalCooldownMs: args.globalCooldownMs,
  })
  scheduleNextCombatAction({
    actor: monster,
    nowMs: args.startedAt,
    skillsById: args.skillsById,
    globalCooldownMs: args.globalCooldownMs,
  })

  const events: BattleEvent[] = []
  let endedAt = args.startedAt

  while (
    character.hp > 0 &&
    monster.hp > 0 &&
    events.length < maxBattleEvents &&
    (character.pendingDamageAt !== null || monster.pendingDamageAt !== null)
  ) {
    const upcoming = nextBattleEvent({
      characterNextAttackAt: pendingCombatActionAt(character),
      monsterNextAttackAt: pendingCombatActionAt(monster),
    })

    if (!Number.isFinite(upcoming.at)) {
      break
    }

    const actor = upcoming.attacker === 'character' ? character : monster

    if (actor.pendingPhase === 'castStart' && actor.pendingSkill) {
      const castEndsAt =
        (actor.pendingSkillStartedAt ?? upcoming.at) + actor.pendingSkill.duration
      events.push(
        createBattlePlaybackEvent({
          at: upcoming.at,
          battleIndex: args.battleIndex,
          attacker: upcoming.attacker,
          damage: 0,
          characterHp: character.hp,
          characterMaxHp: character.combatant.maxHp,
          characterShield: character.shield,
          monsterHp: monster.hp,
          isCrit: false,
          isBlocked: false,
          heal: 0,
          skillId: actor.pendingSkill.id,
          kind: 'castStart',
          castEndsAt,
        }),
      )
      beginPendingBattleCast(actor)
      endedAt = upcoming.at
      continue
    }

    if (upcoming.attacker === 'character') {
      const pendingSkill = character.pendingSkill
      const outgoing =
        pendingSkill === null
          ? args.rollCharacterAutoDamage(character.combatant)
          : args.rollCharacterSkillDamage(
              character.combatant,
              pendingSkill,
              calculateActorSkillBaseDamage(character, pendingSkill),
            )

      const incoming = args.applyHitToMonster({
        rawDamage: outgoing.damage,
        hp: monster.hp,
        monster: monster.combatant,
      })

      monster.hp = incoming.hp
      if (character.pendingSkill === null) {
        character.nextAutoAttackAt += character.combatant.atkIntervalMs
      }

      const bloodsuck = applyBloodsuckHeal({
        hp: character.hp,
        maxHp: character.combatant.maxHp,
        damageDealt: incoming.damage,
        bloodsuck: character.combatant.bloodsuck,
      })
      character.hp = bloodsuck.hp

      events.push(
        createBattlePlaybackEvent({
          at: upcoming.at,
          battleIndex: args.battleIndex,
          attacker: 'character',
          damage: incoming.damage,
          characterHp: character.hp,
          characterMaxHp: character.combatant.maxHp,
          characterShield: character.shield,
          monsterHp: monster.hp,
          isCrit: outgoing.isCrit,
          isBlocked: incoming.isBlocked,
          heal: bloodsuck.heal,
          skillId: pendingSkill?.id,
          kind: 'hit',
        }),
      )

      if (monster.hp <= 0) {
        clearBattleActorPendingAction(monster)
      } else {
        scheduleNextCombatAction({
          actor: character,
          nowMs: upcoming.at,
          skillsById: args.skillsById,
          globalCooldownMs: args.globalCooldownMs,
        })
      }
    } else {
      const pendingSkill = monster.pendingSkill
      const rawDamage =
        pendingSkill === null
          ? args.rollMonsterAutoDamage(monster.combatant)
          : args.rollMonsterSkillDamage(
              monster.combatant,
              pendingSkill,
              calculateActorSkillBaseDamage(monster, pendingSkill),
            )

      const incoming = args.applyHitToCharacter({
        rawDamage,
        hp: character.hp,
        shield: character.shield,
        character: character.combatant,
      })

      character.hp = incoming.hp
      character.shield = incoming.shield
      if (monster.pendingSkill === null) {
        monster.nextAutoAttackAt += monster.combatant.atkIntervalMs
      }

      events.push(
        createBattlePlaybackEvent({
          at: upcoming.at,
          battleIndex: args.battleIndex,
          attacker: 'monster',
          damage: incoming.damage,
          characterHp: character.hp,
          characterMaxHp: character.combatant.maxHp,
          characterShield: character.shield,
          monsterHp: monster.hp,
          isCrit: false,
          isBlocked: incoming.isBlocked,
          heal: 0,
          skillId: pendingSkill?.id,
          kind: 'hit',
        }),
      )

      if (character.hp <= 0) {
        clearBattleActorPendingAction(character)
      } else {
        scheduleNextCombatAction({
          actor: monster,
          nowMs: upcoming.at,
          skillsById: args.skillsById,
          globalCooldownMs: args.globalCooldownMs,
        })
      }
    }

    endedAt = upcoming.at
  }

  let outcome: BattleResult['outcome']
  if (monster.hp <= 0 && character.hp > 0) {
    outcome = 'characterWon'
  } else if (character.hp <= 0) {
    outcome = 'monsterWon'
  } else {
    outcome = 'maxEventsReached'
  }

  const result: BattleResult = {
    events,
    startedAt: args.startedAt,
    endedAt,
    characterHp: character.hp,
    characterShield: character.shield,
    monsterHp: monster.hp,
    outcome,
    characterSkillState: snapshotBattleSkillRuntimeState(character),
  }

  logBattlePlanToConsole({
    battleIndex: args.battleIndex,
    startedAt: result.startedAt,
    endedAt: result.endedAt,
    outcome: result.outcome,
    events: result.events,
  })

  return result
}
