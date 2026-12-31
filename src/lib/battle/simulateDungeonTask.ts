import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'
import { applyKillGoldRateBonus } from '@/lib/battle/applyKillGoldRateBonus'
import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { splitBattleItemDrops } from '@/lib/battle/splitBattleItemDrops'
import { applyBattleCharacterExpGain } from '@/lib/battle/applyBattleCharacterExpGain'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { DungeonTaskSimulation } from '@/types/battle/dungeonTaskSimulation'
import type { Monster } from '@/types/monsters/monster'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'

export function simulateDungeonTask(args: {
  id: string
  dungeonId: string
  dungeonName: string
  amount: number
  sequence: Monster[]
  character: BattleCharacter
  startedAt: number
  nextRandom: () => number
  consumables?: BattleConsumableSimState
}): DungeonTaskSimulation {
  const sequenceInfo: DungeonFightInfo[] = args.sequence.map((monster) => ({
    monsterId: monster.id,
    monsterName: monster.name,
    monsterMaxHp: monster.hp,
    exp: monster.exp,
  }))

  const events: BattleEvent[] = []
  let cursor = args.startedAt
  let character: BattleCharacter = { ...args.character }
  let battlesCompleted = 0
  let gold = 0
  const deferredAmounts: Record<string, number> = {}
  const dropsByKill: BattleKillDrops[] = []
  let outcome: BattleOutcome = 'characterWon'
  let battleIndex = 0
  let stopped = false
  let characterSkillState: BattleSkillRuntimeState | undefined

  for (let run = 0; run < args.amount && !stopped; run += 1) {
    for (const monster of args.sequence) {
      if (character.hp <= 0) {
        outcome = 'monsterWon'
        stopped = true
        break
      }

      const currentBattleIndex = battleIndex
      const battle = simulateBattle({
        character,
        monster: monsterToBattleCombatant(monster),
        startedAt: cursor,
        battleIndex: currentBattleIndex,
        nextRandom: args.nextRandom,
        characterSkillState,
        consumables: args.consumables,
      })
      characterSkillState = battle.characterSkillState

      events.push(...battle.events)
      character = {
        ...character,
        hp: battle.characterHp,
        resource: battle.characterResource,
        shield: battle.characterShield,
      }
      cursor = battle.endedAt
      outcome = battle.outcome
      battleIndex += 1

      if (battle.outcome !== 'characterWon') {
        stopped = true
        break
      }

      battlesCompleted += 1
      character = applyBattleCharacterExpGain(
        character,
        applyKillExpRateBonus(monster.exp, character.killExpRate),
      )

      events.push({
        at: cursor,
        battleIndex: currentBattleIndex,
        attacker: 'character',
        damage: 0,
        characterHp: character.hp,
        characterMaxHp: character.maxHp,
        characterResource: character.resource ?? 0,
        characterMaxResource: character.maxResource ?? 0,
        characterShield: character.shield,
        monsterHp: 0,
        isCrit: false,
        isBlocked: false,
        heal: 0,
      })

      const killGold = applyKillGoldRateBonus(
        rollGoldDrop({
          lowGold: monster.lowGold,
          highGold: monster.highGold,
          random: args.nextRandom(),
        }),
        character.killGoldRate,
      )
      gold += killGold

      const rolledItems = rollMonsterItemDrops({
        drops: monster.drops ?? [],
        nextRandom: args.nextRandom,
      })

      const killItems: BattleItemDrop[] = Object.entries(rolledItems).map(
        ([itemId, amount]) => ({
          itemId,
          amount,
        }),
      )

      dropsByKill.push({
        gold: killGold,
        items: killItems,
      })

      const { deferredItems } = splitBattleItemDrops(killItems)
      for (const drop of deferredItems) {
        deferredAmounts[drop.itemId] = (deferredAmounts[drop.itemId] ?? 0) + drop.amount
      }
    }
  }

  const deferredItems: BattleItemDrop[] = Object.entries(deferredAmounts).map(
    ([itemId, amount]) => ({
      itemId,
      amount,
    }),
  )

  return {
    id: args.id,
    dungeonId: args.dungeonId,
    dungeonName: args.dungeonName,
    amount: args.amount,
    sequence: sequenceInfo,
    startedAt: args.startedAt,
    endedAt: cursor,
    events,
    characterAtEnd: character,
    battlesCompleted,
    outcome,
    drops: {
      gold,
      items: deferredItems,
    },
    dropsByKill,
  }
}
