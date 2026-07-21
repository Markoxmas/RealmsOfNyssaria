import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'
import { maxBattleEvents } from '@/lib/battle/maxBattleEvents'
import { nextBattleEvent } from '@/lib/battle/nextBattleEvent'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleResult } from '@/types/battle/battleResult'

export function simulateBattle(args: {
  character: BattleCombatant
  monster: BattleCombatant
  startedAt: number
  battleIndex: number
  nextRandom: () => number
}): BattleResult {
  let characterHp = args.character.hp
  let monsterHp = args.monster.hp
  let characterNextAttackAt = args.startedAt + args.character.speed
  let monsterNextAttackAt = args.startedAt + args.monster.speed
  let endedAt = args.startedAt

  const events: BattleEvent[] = []

  while (characterHp > 0 && monsterHp > 0 && events.length < maxBattleEvents) {
    const upcoming = nextBattleEvent({
      characterNextAttackAt,
      monsterNextAttackAt,
    })

    if (upcoming.attacker === 'character') {
      const damage = calculateAttackDamage({
        atk: args.character.atk,
        lowAtk: args.character.lowAtk,
        highAtk: args.character.highAtk,
        random: args.nextRandom(),
      })
      monsterHp = Math.max(0, monsterHp - damage)
      characterNextAttackAt += args.character.speed

      events.push({
        at: upcoming.at,
        battleIndex: args.battleIndex,
        attacker: 'character',
        damage,
        characterHp,
        monsterHp,
      })
    } else {
      const damage = calculateAttackDamage({
        atk: args.monster.atk,
        lowAtk: args.monster.lowAtk,
        highAtk: args.monster.highAtk,
        random: args.nextRandom(),
      })
      characterHp = Math.max(0, characterHp - damage)
      monsterNextAttackAt += args.monster.speed

      events.push({
        at: upcoming.at,
        battleIndex: args.battleIndex,
        attacker: 'monster',
        damage,
        characterHp,
        monsterHp,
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
    monsterHp,
    outcome,
  }
}
