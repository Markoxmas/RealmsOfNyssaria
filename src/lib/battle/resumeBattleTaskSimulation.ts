import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { getActiveBattleBuffsFromEvents } from '@/lib/battle/getActiveBattleBuffsFromEvents'
import { getActiveBattleChannelsFromEvents } from '@/lib/battle/getActiveBattleChannelsFromEvents'
import { getActiveBattleDotsFromEvents } from '@/lib/battle/getActiveBattleDotsFromEvents'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { getCharacterShieldAtEventTime } from '@/lib/battle/getCharacterShieldAtEventTime'
import { getCharacterSkillRuntimeStateFromEvents } from '@/lib/battle/getCharacterSkillRuntimeStateFromEvents'
import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'
import { applyKillGoldRateBonus } from '@/lib/battle/applyKillGoldRateBonus'
import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { scaleBattleCharacterHpToNewMax } from '@/lib/battle/scaleBattleCharacterHpToNewMax'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { splitBattleItemDrops } from '@/lib/battle/splitBattleItemDrops'
import { applyBattleCharacterExpGain } from '@/lib/battle/applyBattleCharacterExpGain'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import { getCombatDeferredRewardsForKills } from '@/lib/tasks/getCombatDeferredRewardsForKills'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'

type ResumeBattleTaskArgs = {
  task: BattleTask | BossTask
  character: BattleCharacter
  monster: BattleCombatant
  nowMs: number
  nextRandom: () => number
  monsterExp: number
  lowGold: number
  highGold: number
  itemDrops: MonsterItemDrop[]
  consumables?: BattleConsumableSimState
}

function appendKillRewards(args: {
  dropsByKill: BattleKillDrops[]
  deferredAmounts: Record<string, number>
  goldTotal: { value: number }
  itemDrops: MonsterItemDrop[]
  lowGold: number
  highGold: number
  killGoldRate: number
  nextRandom: () => number
}): void {
  const killGold = applyKillGoldRateBonus(
    rollGoldDrop({
      lowGold: args.lowGold,
      highGold: args.highGold,
      random: args.nextRandom(),
    }),
    args.killGoldRate,
  )
  args.goldTotal.value += killGold

  const rolledItems = rollMonsterItemDrops({
    drops: args.itemDrops,
    nextRandom: args.nextRandom,
  })

  const killItems: BattleItemDrop[] = Object.entries(rolledItems).map(([itemId, amount]) => ({
    itemId,
    amount,
  }))

  args.dropsByKill.push({
    gold: killGold,
    items: killItems,
  })

  const { deferredItems } = splitBattleItemDrops(killItems)
  for (const drop of deferredItems) {
    args.deferredAmounts[drop.itemId] = (args.deferredAmounts[drop.itemId] ?? 0) + drop.amount
  }
}

/** Re-simulates the remaining kills of an in-progress battle/boss task from nowMs. */
export function resumeBattleTaskSimulation(args: ResumeBattleTaskArgs): BattleTaskSimulation {
  const view = getBattleViewState(args.task, args.nowMs)
  const prefixEvents = args.task.events.filter((event) => event.at <= args.nowMs)
  const progress = getBattleTaskProgress(args.task, args.nowMs)
  const completedKills = Math.max(args.task.grantedKills, progress.defeated)
  const remainingKills = Math.max(0, args.task.amount - completedKills)

  let character = scaleBattleCharacterHpToNewMax({
    character: args.character,
    currentHp: view.characterHp,
    currentMaxHp: view.characterMaxHp,
  })
  character = {
    ...character,
    shield: getCharacterShieldAtEventTime(args.task.events, args.nowMs),
  }

  const events: BattleEvent[] = [...prefixEvents]
  const dropsByKill: BattleKillDrops[] = [...args.task.dropsByKill.slice(0, completedKills)]
  const deferredAmounts: Record<string, number> = {}
  const goldTotal = { value: 0 }
  let cursor = args.nowMs
  let outcome: BattleOutcome = args.task.outcome
  let battlesCompleted = completedKills

  if (remainingKills === 0 || character.hp <= 0) {
    return buildResult(args, events, dropsByKill, character, cursor, battlesCompleted, outcome)
  }

  let fightsLeft = remainingKills
  let battleIndex = view.battleIndex
  let monsterHp = view.isBetweenBattles ? args.monster.hp : view.monsterHp
  let characterSkillState: BattleSkillRuntimeState | undefined =
    getCharacterSkillRuntimeStateFromEvents({
      events: prefixEvents,
      nowMs: args.nowMs,
      skillsById: defaultSkillsById,
      globalCooldownMs: defaultSkillsConfig.globalCooldownMs,
    })

  let resumeActiveDots = view.isBetweenBattles
    ? characterSkillState?.transferableDots
    : getActiveBattleDotsFromEvents({
        events: prefixEvents,
        nowMs: args.nowMs,
        battleIndex,
        skillsById: defaultSkillsById,
      })
  let resumeActiveChannels = view.isBetweenBattles
    ? undefined
    : getActiveBattleChannelsFromEvents({
        events: prefixEvents,
        nowMs: args.nowMs,
        battleIndex,
        skillsById: defaultSkillsById,
      })
  let resumeActiveBuffs: ActiveBattleBuff[] | undefined = getActiveBattleBuffsFromEvents({
    events: prefixEvents,
    nowMs: args.nowMs,
    skillsById: defaultSkillsById,
  })

  while (fightsLeft > 0 && character.hp > 0) {
    const battle = simulateBattle({
      character,
      monster: {
        ...args.monster,
        hp: monsterHp,
      },
      startedAt: cursor,
      battleIndex,
      nextRandom: args.nextRandom,
      characterSkillState,
      activeDots: resumeActiveDots,
      activeChannels: resumeActiveChannels,
      activeBuffs: resumeActiveBuffs,
      consumables: args.consumables,
    })
    resumeActiveDots = undefined
    resumeActiveChannels = undefined
    resumeActiveBuffs = undefined
    characterSkillState = battle.characterSkillState

    events.push(...battle.events)
    character = {
      ...character,
      hp: battle.characterHp,
      shield: battle.characterShield,
    }
    cursor = battle.endedAt
    outcome = battle.outcome
    monsterHp = args.monster.hp

    if (battle.outcome !== 'characterWon') {
      break
    }

    battlesCompleted += 1
    fightsLeft -= 1
    character = applyBattleCharacterExpGain(
      character,
      applyKillExpRateBonus(args.monsterExp, character.killExpRate),
    )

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

    appendKillRewards({
      dropsByKill,
      deferredAmounts,
      goldTotal,
      itemDrops: args.itemDrops,
      lowGold: args.lowGold,
      highGold: args.highGold,
      killGoldRate: character.killGoldRate,
      nextRandom: args.nextRandom,
    })

    battleIndex += 1
  }

  return buildResult(args, events, dropsByKill, character, cursor, battlesCompleted, outcome)
}

function buildResult(
  args: ResumeBattleTaskArgs,
  events: BattleEvent[],
  dropsByKill: BattleKillDrops[],
  character: BattleCharacter,
  cursor: number,
  battlesCompleted: number,
  outcome: BattleOutcome,
): BattleTaskSimulation {
  const deferred = getCombatDeferredRewardsForKills(
    { ...args.task, dropsByKill },
    dropsByKill.length,
  )

  return {
    id: args.task.id,
    monsterId: args.task.monsterId,
    monsterName: args.task.monsterName,
    amount: args.task.amount,
    startedAt: args.task.startedAt,
    endedAt: cursor,
    events,
    characterHpAtEnd: character.hp,
    characterShieldAtEnd: character.shield,
    characterAtEnd: character,
    battlesCompleted,
    outcome,
    drops: deferred,
    dropsByKill,
  }
}