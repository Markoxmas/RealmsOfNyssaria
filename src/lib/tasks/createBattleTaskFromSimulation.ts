import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BattleTaskCollectGoal } from '@/types/tasks/battleTaskCollectGoal'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export function createBattleTaskFromSimulation(args: {
  simulation: BattleTaskSimulation
  segmentKillCount: number
  monster: BattleCombatant
  expPerKill: number
  characterName: string
  characterTotalHp: number
  characterHpAtStart: number
  characterTotalResource: number
  characterResourceAtStart: number
  activityLocation?: TaskActivityLocation
  collectGoal?: BattleTaskCollectGoal
}): BattleTask {
  const { simulation } = args

  return {
    kind: 'battle',
    id: simulation.id,
    monsterId: simulation.monsterId,
    monsterName: simulation.monsterName,
    amount: args.segmentKillCount,
    monsterMaxHp: args.monster.hp,
    expPerKill: args.expPerKill,
    grantedKills: 0,
    consumableInventoryEventCursor: -1,
    characterName: args.characterName,
    characterTotalHp: args.characterTotalHp,
    characterHpAtStart: args.characterHpAtStart,
    characterTotalResource: args.characterTotalResource,
    characterResourceAtStart: args.characterResourceAtStart,
    startedAt: simulation.startedAt,
    endsAt: simulation.endedAt,
    events: simulation.events,
    outcome: simulation.outcome,
    drops: simulation.drops,
    dropsByKill: simulation.dropsByKill,
    collectGoal: args.collectGoal,
    activityLocation: args.activityLocation,
  }
}