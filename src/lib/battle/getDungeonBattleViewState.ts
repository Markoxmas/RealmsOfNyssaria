import {
  getTaskCharacterResourceAtStart,
  getTaskCharacterTotalResource,
} from '@/lib/battle/getTaskCharacterResourceFields'
import { resolveCharacterResourceFromEvents } from '@/lib/battle/resolveCharacterResourceFromEvents'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import type { BattleViewState } from '@/types/battle/battleViewState'
import type { DungeonTask } from '@/types/tasks/dungeonTask'

/** Resolves live/offline HP and which dungeon fight is active from timed events. */
export function getDungeonBattleViewState(
  task: DungeonTask,
  nowMs: number,
): BattleViewState {
  const fightCount = getDungeonTotalFights(task)
  const firstFight = task.sequence[0]
  const firstMaxHp = firstFight?.monsterMaxHp ?? 0

  if (nowMs <= task.startedAt) {
    return {
      battleIndex: 0,
      monsterHp: firstMaxHp,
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
      monsterHp: firstMaxHp,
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

  if (lastEvent.monsterHp <= 0 && lastEvent.battleIndex + 1 < fightCount && !isComplete) {
    const nextFight = getDungeonFightAtIndex(task, lastEvent.battleIndex + 1)
    return {
      battleIndex: lastEvent.battleIndex + 1,
      monsterHp: nextFight?.monsterMaxHp ?? 0,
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
