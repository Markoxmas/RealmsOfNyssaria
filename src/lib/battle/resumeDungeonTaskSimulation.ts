import { defaultSkillsById, defaultSkillsConfig } from '@/config/default/loaders/skills'
import { getActiveBattleBuffsFromEvents } from '@/lib/battle/getActiveBattleBuffsFromEvents'
import { getActiveBattleChannelsFromEvents } from '@/lib/battle/getActiveBattleChannelsFromEvents'
import { getActiveBattleDotsFromEvents } from '@/lib/battle/getActiveBattleDotsFromEvents'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { getCharacterShieldAtEventTime } from '@/lib/battle/getCharacterShieldAtEventTime'
import { getCharacterSkillRuntimeStateFromEvents } from '@/lib/battle/getCharacterSkillRuntimeStateFromEvents'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { applyKillExpRateBonus } from '@/lib/battle/applyKillExpRateBonus'
import { applyKillGoldRateBonus } from '@/lib/battle/applyKillGoldRateBonus'
import { rollGoldDrop } from '@/lib/battle/rollGoldDrop'
import { rollMonsterItemDrops } from '@/lib/battle/rollMonsterItemDrops'
import { scaleBattleCharacterHpToNewMax } from '@/lib/battle/scaleBattleCharacterHpToNewMax'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { applyBattleCharacterExpGain } from '@/lib/battle/applyBattleCharacterExpGain'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import { getDungeonTaskProgress } from '@/lib/tasks/getDungeonTaskProgress'
import { getCombatDeferredRewardsForKills } from '@/lib/tasks/getCombatDeferredRewardsForKills'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleOutcome } from '@/types/battle/battleOutcome'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'
import type { DungeonTaskSimulation } from '@/types/battle/dungeonTaskSimulation'
import type { Monster } from '@/types/monsters/monster'
import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'
import type { BattleConsumableSimState } from '@/types/battle/battleConsumableSimState'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

export function resumeDungeonTaskSimulation(args: {
  task: DungeonTask
  sequence: Monster[]
  character: BattleCharacter
  nowMs: number
  nextRandom: () => number
  consumables?: BattleConsumableSimState
}): DungeonTaskSimulation {
  const view = getDungeonBattleViewState(args.task, args.nowMs)
  const totalFights = getDungeonTotalFights(args.task)
  const progress = getDungeonTaskProgress(args.task, args.nowMs)
  const completedKills = Math.max(args.task.grantedKills, progress.defeated)
  const prefixEvents = args.task.events.filter((event) => event.at <= args.nowMs)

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
  let cursor = args.nowMs
  let outcome: BattleOutcome = args.task.outcome
  let battlesCompleted = completedKills
  let battleIndex = view.battleIndex
  let monsterHp = view.isBetweenBattles
    ? getDungeonFightAtIndex(args.task, battleIndex)?.monsterMaxHp ?? 0
    : view.monsterHp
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

  for (let killIndex = completedKills; killIndex < totalFights; killIndex += 1) {
    if (character.hp <= 0) {
      outcome = 'monsterWon'
      break
    }

    const fightInfo = getDungeonFightAtIndex(args.task, killIndex)
    const monsterDef = args.sequence.find((monster) => monster.id === fightInfo?.monsterId)
    if (!monsterDef) {
      break
    }

    const currentBattleIndex = killIndex
    const monster = monsterToBattleCombatant(monsterDef)
    const startingMonsterHp = killIndex === battleIndex ? monsterHp : monster.hp

    const battle = simulateBattle({
      character,
      monster: {
        ...monster,
        hp: startingMonsterHp,
      },
      startedAt: cursor,
      battleIndex: currentBattleIndex,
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
    monsterHp = monster.hp

    if (battle.outcome !== 'characterWon') {
      break
    }

    battlesCompleted += 1
    character = applyBattleCharacterExpGain(
      character,
      applyKillExpRateBonus(monsterDef.exp, character.killExpRate),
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
        lowGold: monsterDef.lowGold,
        highGold: monsterDef.highGold,
        random: args.nextRandom(),
      }),
      character.killGoldRate,
    )

    const rolledItems = rollMonsterItemDrops({
      drops: monsterDef.drops ?? [],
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

    battleIndex = killIndex + 1
  }

  const deferred = getCombatDeferredRewardsForKills(
    { ...args.task, dropsByKill },
    dropsByKill.length,
  )

  return {
    id: args.task.id,
    dungeonId: args.task.dungeonId,
    dungeonName: args.task.dungeonName,
    amount: args.task.amount,
    sequence: args.task.sequence,
    startedAt: args.task.startedAt,
    endedAt: cursor,
    events,
    characterAtEnd: character,
    battlesCompleted,
    outcome,
    drops: deferred,
    dropsByKill,
  }
}