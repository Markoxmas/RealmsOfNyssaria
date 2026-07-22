import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'

export function simulateBattleTask(args: {
  id: string
  monsterId: string
  monsterName: string
  amount: number
  character: BattleCombatant
  monster: BattleCombatant
  lowGold: number
  highGold: number
  startedAt: number
  nextRandom: () => number
}): BattleTaskSimulation {
  const events: BattleEvent[] = []
  let cursor = args.startedAt
  let characterHp = args.character.hp
  let battlesCompleted = 0
  let gold = 0
  let outcome: BattleOutcome = 'characterWon'

  for (let battleIndex = 0; battleIndex < args.amount; battleIndex += 1) {
    if (characterHp <= 0) {
      outcome = 'monsterWon'
      break
    }

    const battle = simulateBattle({
      character: {
        ...args.character,
        hp: characterHp,
      },
      monster: args.monster,
      startedAt: cursor,
      battleIndex,
      nextRandom: args.nextRandom,
    })

    events.push(...battle.events)
    characterHp = battle.characterHp
    cursor = battle.endedAt
    outcome = battle.outcome

    if (battle.outcome !== 'characterWon') {
      break
    }

    battlesCompleted += 1
    gold += rollGoldDrop({
      lowGold: args.lowGold,
      highGold: args.highGold,
      random: args.nextRandom(),
    })
  }

  return {
    id: args.id,
    monsterId: args.monsterId,
    monsterName: args.monsterName,
    amount: args.amount,
    startedAt: args.startedAt,
    endedAt: cursor,
    events,
    characterHpAtEnd: characterHp,
    battlesCompleted,
    outcome,
    drops: {
      gold,
    },
  }
}
