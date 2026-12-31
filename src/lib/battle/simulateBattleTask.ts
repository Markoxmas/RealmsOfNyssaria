import { estimateCollectBattleLimit } from '@/lib/battle/estimateCollectBattleLimit'
import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'
import { applyKillGoldRateBonus } from '@/lib/battle/applyKillGoldRateBonus'
import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { splitBattleItemDrops } from '@/lib/battle/splitBattleItemDrops'
import { applyBattleCharacterExpGain } from '@/lib/battle/applyBattleCharacterExpGain'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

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
  /** When set, fight until this many of the item have dropped (amount becomes a max). */
  collectUntil?: {
    itemId: string
    amount: number
  }
  consumables?: BattleConsumableSimState
}): BattleTaskSimulation {
  const events: BattleEvent[] = []
  let cursor = args.startedAt
  let character: BattleCharacter = { ...args.character }
  let battlesCompleted = 0
  let gold = 0
  const deferredAmounts: Record<string, number> = {}
  const dropsByKill: BattleKillDrops[] = []
  let outcome: BattleOutcome = 'characterWon'
  let collectedTarget = 0
  let characterSkillState: BattleSkillRuntimeState | undefined

  const collectDropRate =
    args.collectUntil === undefined
      ? 0
      : (args.itemDrops.find((drop) => drop.id === args.collectUntil?.itemId)?.dropRate ?? 0)

  const maxBattles =
    args.collectUntil === undefined
      ? args.amount
      : estimateCollectBattleLimit(args.collectUntil.amount, collectDropRate)

  for (let battleIndex = 0; battleIndex < maxBattles; battleIndex += 1) {
    if (character.hp <= 0) {
      outcome = 'monsterWon'
      break
    }

    if (
      args.collectUntil !== undefined &&
      collectedTarget >= args.collectUntil.amount
    ) {
      break
    }

    const battle = simulateBattle({
      character,
      monster: args.monster,
      startedAt: cursor,
      battleIndex,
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

    if (battle.outcome !== 'characterWon') {
      break
    }

    battlesCompleted += 1
    character = applyBattleCharacterExpGain(
      character,
      applyKillExpRateBonus(args.monsterExp, character.killExpRate),
    )

    // Record post-kill stats so level-ups (max HP / HP gain) are visible before the next fight.
    events.push({
      at: cursor,
      battleIndex,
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
        lowGold: args.lowGold,
        highGold: args.highGold,
        random: args.nextRandom(),
      }),
      character.killGoldRate,
    )
    gold += killGold

    const rolledItems = rollMonsterItemDrops({
      drops: args.itemDrops,
      nextRandom: args.nextRandom,
    })

    const killItems: BattleItemDrop[] = Object.entries(rolledItems).map(([itemId, amount]) => ({
      itemId,
      amount,
    }))

    dropsByKill.push({
      gold: killGold,
      items: killItems,
    })

    const { deferredItems } = splitBattleItemDrops(killItems)
    for (const drop of deferredItems) {
      deferredAmounts[drop.itemId] = (deferredAmounts[drop.itemId] ?? 0) + drop.amount
    }

    if (args.collectUntil !== undefined) {
      collectedTarget += rolledItems[args.collectUntil.itemId] ?? 0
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
    monsterId: args.monsterId,
    monsterName: args.monsterName,
    amount:
      args.collectUntil !== undefined ? Math.max(battlesCompleted, 1) : args.amount,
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
      items: deferredItems,
    },
    dropsByKill,
  }
}
