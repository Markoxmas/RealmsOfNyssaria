import { applyBloodsuckHeal } from '@/lib/battle/applyBloodsuckHeal'
import { applyExpectedIncomingDamage } from '@/lib/battle/applyExpectedIncomingDamage'
import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'
import { calculateDeterministicOutgoingAttackDamage } from '@/lib/battle/calculateDeterministicOutgoingAttackDamage'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'
import { nextBattleEvent } from '@/lib/battle/nextBattleEvent'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleResult } from '@/types/battle/battleResult'

/** Same structure as {@link simulateBattle} but uses mid damage and expected crit/block. */
export function simulateBattleDeterministic(args: {
  character: BattleCombatant
  monster: BattleCombatant
  startedAt: number
  battleIndex: number
}): BattleResult {
  let characterHp = args.character.hp
  let characterShield = args.character.shield
  let monsterHp = args.monster.hp
  let characterNextAttackAt = args.startedAt + args.character.atkIntervalMs
  let monsterNextAttackAt = args.startedAt + args.monster.atkIntervalMs
  let endedAt = args.startedAt

  const events: BattleResult['events'] = []

  while (characterHp > 0 && monsterHp > 0 && events.length < maxBattleEvents) {
    const upcoming = nextBattleEvent({
      characterNextAttackAt,
      monsterNextAttackAt,
    })

    if (upcoming.attacker === 'character') {
      const rawDamage = calculateDeterministicOutgoingAttackDamage({
        atk: args.character.atk,
        lowAtk: args.character.lowAtk,
        highAtk: args.character.highAtk,
        critRate: args.character.critRate,
        critDamage: args.character.critDamage,
      })

      const incoming = applyExpectedIncomingDamage({
        rawDamage,
        hp: monsterHp,
        shield: args.monster.shield,
        def: args.monster.def,
        absorb: args.monster.absorb,
        blockRate: args.monster.blockRate,
      })

      monsterHp = incoming.hp
      characterNextAttackAt += args.character.atkIntervalMs

      const bloodsuck = applyBloodsuckHeal({
        hp: characterHp,
        maxHp: args.character.maxHp,
        damageDealt: incoming.damage,
        bloodsuck: args.character.bloodsuck,
      })
      characterHp = bloodsuck.hp

      events.push({
        at: upcoming.at,
        battleIndex: args.battleIndex,
        attacker: 'character',
        damage: incoming.damage,
        characterHp,
        characterMaxHp: args.character.maxHp,
        characterShield,
        monsterHp,
        isCrit: false,
        isBlocked: incoming.isBlocked,
        heal: bloodsuck.heal,
      })
    } else {
      const rawDamage = calculateAttackDamage({
        atk: args.monster.atk,
        lowAtk: args.monster.lowAtk,
        highAtk: args.monster.highAtk,
        random: 0.5,
      })

      const incoming = applyExpectedIncomingDamage({
        rawDamage,
        hp: characterHp,
        shield: characterShield,
        def: args.character.def,
        absorb: args.character.absorb,
        blockRate: args.character.blockRate,
      })

      characterHp = incoming.hp
      characterShield = incoming.shield
      monsterNextAttackAt += args.monster.atkIntervalMs

      events.push({
        at: upcoming.at,
        battleIndex: args.battleIndex,
        attacker: 'monster',
        damage: incoming.damage,
        characterHp,
        characterMaxHp: args.character.maxHp,
        characterShield,
        monsterHp,
        isCrit: false,
        isBlocked: incoming.isBlocked,
        heal: 0,
      })
    }

    endedAt = upcoming.at
  }

  let outcome: BattleResult['outcome']
  if (monsterHp <= 0 && characterHp > 0) {
    outcome = 'characterWon'
  } else if (characterHp <= 0) {
    outcome = 'monsterWon'
  } else {
    outcome = 'maxEventsReached'
  }

  return {
    events,
    startedAt: args.startedAt,
    endedAt,
    characterHp,
    characterShield,
    monsterHp,
    outcome,
  }
}