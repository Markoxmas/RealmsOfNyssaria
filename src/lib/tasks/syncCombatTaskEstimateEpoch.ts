import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { countDefeatedMonstersAt } from '@/lib/battle/countDefeatedMonstersAt'
import { estimateDeterministicBattleTaskDurationMs } from '@/lib/battle/estimateDeterministicBattleTaskDurationMs'
import { estimateDeterministicDungeonTaskDurationMs } from '@/lib/battle/estimateDeterministicDungeonTaskDurationMs'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import type { Character } from '@/types/character/character'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'
import type { CombatTaskTimeEstimate } from '@/types/tasks/combatTaskTimeEstimate'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

type CombatTimingTask = (BattleTask | BossTask | DungeonTask) & CombatTaskTimeEstimate

export function syncCombatTaskEstimateEpoch(args: {
  task: CombatTimingTask
  character: Character
  skillLoadout: SkillLoadout
  nowMs: number
  collectCollectedAmount?: number
  /** When false, keeps `estimateStartedAt` and only updates `estimateTotalMs`. */
  resetElapsedEpoch?: boolean
}): void {
  const resetElapsedEpoch = args.resetElapsedEpoch !== false
  const defeated = countDefeatedMonstersAt(args.task.events, args.nowMs)
  const inProgress =
    args.nowMs >= args.task.startedAt && args.nowMs < args.task.endsAt
  const epochStartedAt =
    !resetElapsedEpoch && args.task.estimateStartedAt !== undefined
      ? args.task.estimateStartedAt
      : inProgress
        ? args.nowMs
        : args.task.startedAt
  const startedAtForSim = inProgress ? args.nowMs : args.task.startedAt

  if (args.task.kind === 'dungeon') {
    syncDungeonEstimate(
      {
        task: args.task,
        character: args.character,
        skillLoadout: args.skillLoadout,
        nowMs: args.nowMs,
      },
      defeated,
      inProgress,
      epochStartedAt,
      startedAtForSim,
    )
    return
  }

  syncBattleEstimate(
    {
      task: args.task,
      character: args.character,
      skillLoadout: args.skillLoadout,
      nowMs: args.nowMs,
      collectCollectedAmount: args.collectCollectedAmount,
    },
    defeated,
    inProgress,
    epochStartedAt,
    startedAtForSim,
  )
}

function syncBattleEstimate(
  args: {
    task: (BattleTask | BossTask) & CombatTaskTimeEstimate
    character: Character
    skillLoadout: SkillLoadout
    nowMs: number
    collectCollectedAmount?: number
  },
  defeated: number,
  inProgress: boolean,
  epochStartedAt: number,
  startedAtForSim: number,
): void {
  const monster = defaultMonstersById[args.task.monsterId]
  if (!monster) {
    return
  }

  const base = characterToBattleCharacter(args.character, args.skillLoadout)
  const view = inProgress ? getBattleViewState(args.task, args.nowMs) : null
  const battleCharacter = view
    ? { ...base, hp: view.characterHp, maxHp: view.characterMaxHp, shield: view.characterShield }
    : base

  let killCount = Math.max(0, args.task.amount - defeated)
  let collectItemId: string | undefined
  let collectItemAmount: number | undefined

  if (args.task.kind === 'battle' && args.task.collectGoal) {
    const goal = args.task.collectGoal
    const collected = args.collectCollectedAmount ?? 0
    collectItemId = goal.itemId
    collectItemAmount = Math.max(0, goal.amount - collected)
    killCount = 0
  }

  const estimateTotalMs = estimateDeterministicBattleTaskDurationMs({
    character: battleCharacter,
    monster: monsterToBattleCombatant(monster),
    monsterExp: args.task.expPerKill,
    startedAt: startedAtForSim,
    killCount,
    itemDrops: monster.drops ?? [],
    collectItemId,
    collectItemAmount,
  })

  args.task.estimateStartedAt = epochStartedAt
  args.task.estimateTotalMs = estimateTotalMs
}

function syncDungeonEstimate(
  args: {
    task: DungeonTask & CombatTaskTimeEstimate
    character: Character
    skillLoadout: SkillLoadout
    nowMs: number
  },
  defeated: number,
  inProgress: boolean,
  epochStartedAt: number,
  startedAtForSim: number,
): void {
  const sequence = args.task.sequence
    .map((fight) => defaultMonstersById[fight.monsterId])
    .filter((monster): monster is NonNullable<typeof monster> => monster !== undefined)

  if (sequence.length === 0) {
    return
  }

  const base = characterToBattleCharacter(args.character, args.skillLoadout)
  const view = inProgress ? getDungeonBattleViewState(args.task, args.nowMs) : null
  const battleCharacter = view
    ? { ...base, hp: view.characterHp, maxHp: view.characterMaxHp, shield: view.characterShield }
    : base

  const estimateTotalMs = estimateDeterministicDungeonTaskDurationMs({
    character: battleCharacter,
    monsters: sequence.map((monster) => monsterToBattleCombatant(monster)),
    monsterExpPerFight: sequence.map((monster) => monster.exp),
    startedAt: startedAtForSim,
    totalFightCount: getDungeonTotalFights(args.task),
    defeatedFights: defeated,
  })

  args.task.estimateStartedAt = epochStartedAt
  args.task.estimateTotalMs = estimateTotalMs
}