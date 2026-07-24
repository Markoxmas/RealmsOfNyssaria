import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { applyExpGain } from '@/lib/character/applyExpGain'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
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
  character: BattleCharacter
  monster: BattleCombatant
  monsterExp: number
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  startedAt: number
  nextRandom: () => number
}): BattleTaskSimulation {
  const events: BattleEvent[] = []
  let cursor = args.startedAt
  let character: BattleCharacter = { ...args.character }
  let battlesCompleted = 0
  let gold = 0
  const itemAmounts: Record<string, number> = {}
  let outcome: BattleOutcome = 'characterWon'

  for (let battleIndex = 0; battleIndex < args.amount; battleIndex += 1) {
    if (character.hp <= 0) {
      outcome = 'monsterWon'
      break
    }

    const battle = simulateBattle({
      character,
      monster: args.monster,
      startedAt: cursor,
      battleIndex,
      nextRandom: args.nextRandom,
    })

    events.push(...battle.events)
    character = {
      ...character,
      hp: battle.characterHp,
      shield: battle.characterShield,
    }
    cursor = battle.endedAt
    outcome = battle.outcome

    if (battle.outcome !== 'characterWon') {
      break
    }

    battlesCompleted += 1
    character = applyExpGain(character, args.monsterExp)

    // Record post-kill stats so level-ups (max HP / HP gain) are visible before the next fight.
    events.push({
      at: cursor,
      battleIndex,
      attacker: 'character',
      damage: 0,
      characterHp: character.hp,
      characterMaxHp: character.maxHp,
      characterShield: character.shield,
      monsterHp: 0,
      isCrit: false,
      isBlocked: false,
      heal: 0,
    })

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
    characterHpAtEnd: character.hp,
    characterShieldAtEnd: character.shield,
    characterAtEnd: character,
    battlesCompleted,
    outcome,
    drops: {
      gold,
      items,
    },
  }
}
