import type { BattleTaskSimulation } from '@/types/battle/battleTaskSimulation'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'

type CombatBattleTask = BattleTask | BossTask

/** Overwrites simulation fields on a queued battle/boss task (keeps grantedKills). */
export function applyBattleTaskSimulation(
  task: CombatBattleTask,
  simulation: BattleTaskSimulation,
  characterHpAtStart: number,
  characterTotalHp: number,
  characterResourceAtStart: number,
  characterTotalResource: number,
): void {
  task.characterHpAtStart = characterHpAtStart
  task.characterTotalHp = characterTotalHp
  task.characterResourceAtStart = characterResourceAtStart
  task.characterTotalResource = characterTotalResource
  task.startedAt = simulation.startedAt
  task.endsAt = simulation.endedAt
  task.events = simulation.events
  task.outcome = simulation.outcome
  task.drops = simulation.drops
  task.dropsByKill = simulation.dropsByKill
  if (task.kind === 'battle') {
    task.amount = simulation.amount
  }
}