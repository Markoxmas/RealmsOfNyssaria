import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

export function simulateBattleTask(args: {
  id: string
  monsterId: string
  monsterName: string
  amount: number
  character: BattleCombatant
  monster: BattleCombatant
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  startedAt: number
  nextRandom: () => number
}): BattleTaskSimulation {
  const events: BattleEvent[] = []
  let cursor = args.startedAt
  let characterHp = args.character.hp
  let characterShield = args.character.shield
  let battlesCompleted = 0
  let gold = 0
  const itemAmounts: Record<string, number> = {}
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
        shield: characterShield,
      },
      monster: args.monster,
      startedAt: cursor,
      battleIndex,
      nextRandom: args.nextRandom,
    })

    events.push(...battle.events)
    characterHp = battle.characterHp
    characterShield = battle.characterShield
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

    const rolledItems = rollMonsterItemDrops({
      drops: args.itemDrops,
      nextRandom: args.nextRandom,
    })

    for (const [itemId, amount] of Object.entries(rolledItems)) {
      itemAmounts[itemId] = (itemAmounts[itemId] ?? 0) + amount
    }
  }

  const items: BattleItemDrop[] = Object.entries(itemAmounts).map(([itemId, amount]) => ({
    itemId,
    amount,
  }))

  return {
    id: args.id,
    monsterId: args.monsterId,
    monsterName: args.monsterName,
    amount: args.amount,
    startedAt: args.startedAt,
    endedAt: cursor,
    events,
    characterHpAtEnd: characterHp,
    characterShieldAtEnd: characterShield,
    battlesCompleted,
    outcome,
    drops: {
      gold,
      items,
    },
  }
}
