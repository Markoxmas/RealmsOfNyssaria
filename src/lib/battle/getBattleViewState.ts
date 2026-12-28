import {
  getTaskCharacterResourceAtStart,
  getTaskCharacterTotalResource,
} from '@/lib/battle/getTaskCharacterResourceFields'
import { resolveCharacterResourceFromEvents } from '@/lib/battle/resolveCharacterResourceFromEvents'
import type { BattleViewState } from '@/types/battle/battleViewState'
import type { BattleTask } from '@/types/tasks/battleTask'
import type { BossTask } from '@/types/tasks/bossTask'

/** Resolves live/offline HP and which fight is active from timed events. */
export function getBattleViewState(
  task: BattleTask | BossTask,
  nowMs: number,
): BattleViewState {
  if (nowMs <= task.startedAt) {
    return {
      battleIndex: 0,
      monsterHp: task.monsterMaxHp,
      characterHp: task.characterHpAtStart,
      characterMaxHp: task.characterTotalHp,
      characterResource: getTaskCharacterResourceAtStart(task),
      characterMaxResource: getTaskCharacterTotalResource(task),
      characterShield: 0,
      isComplete: false,
      isBetweenBattles: false,
    }
  }

  let lastEventIndex = -1
  for (let index = 0; index < task.events.length; index += 1) {
    if (task.events[index].at > nowMs) {
      break
    }
    lastEventIndex = index
  }

  if (lastEventIndex < 0) {
    return {
      battleIndex: 0,
      monsterHp: task.monsterMaxHp,
      characterHp: task.characterHpAtStart,
      characterMaxHp: task.characterTotalHp,
      characterResource: getTaskCharacterResourceAtStart(task),
      characterMaxResource: getTaskCharacterTotalResource(task),
      characterShield: 0,
      isComplete: false,
      isBetweenBattles: false,
    }
  }

  const lastEvent = task.events[lastEventIndex]
  const resourceView = resolveCharacterResourceFromEvents({
    events: task.events,
    upToIndex: lastEventIndex,
    task,
  })
  const isComplete = nowMs >= task.endsAt || lastEvent.characterHp <= 0

  if (lastEvent.monsterHp <= 0 && lastEvent.battleIndex + 1 < task.amount && !isComplete) {
    return {
      battleIndex: lastEvent.battleIndex + 1,
      monsterHp: task.monsterMaxHp,
      characterHp: lastEvent.characterHp,
      characterMaxHp: lastEvent.characterMaxHp,
      characterResource: resourceView.characterResource,
      characterMaxResource: resourceView.characterMaxResource,
      characterShield: lastEvent.characterShield,
      isComplete: false,
      isBetweenBattles: true,
    }
  }

  return {
    battleIndex: lastEvent.battleIndex,
    monsterHp: lastEvent.monsterHp,
    characterHp: lastEvent.characterHp,
    characterMaxHp: lastEvent.characterMaxHp,
    characterResource: resourceView.characterResource,
    characterMaxResource: resourceView.characterMaxResource,
    characterShield: lastEvent.characterShield,
    isComplete,
    isBetweenBattles: false,
  }
}
