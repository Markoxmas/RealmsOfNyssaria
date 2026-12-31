import { restoreBattleCharacterAfterResurrection } from '@/lib/battle/restoreBattleCharacterAfterResurrection'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { getDungeonBattleViewState } from '@/lib/battle/getDungeonBattleViewState'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { scaleBattleCharacterHpToNewMax } from '@/lib/battle/scaleBattleCharacterHpToNewMax'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { Character } from '@/types/character/character'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { TaskItem } from '@/types/tasks/taskItem'

function advancePastCompletedCombatTask(
  battleCharacter: BattleCharacter,
  task: Extract<TaskItem, { kind: 'battle' | 'dungeon' | 'boss' }>,
  nowMs: number,
): BattleCharacter {
  const view =
    task.kind === 'dungeon'
      ? getDungeonBattleViewState(task, nowMs)
      : getBattleViewState(task, nowMs)

  return scaleBattleCharacterHpToNewMax({
    character: battleCharacter,
    currentHp: view.characterHp,
    currentMaxHp: view.characterMaxHp,
  })
}

/** Battle character stats for re-simulating the queue from a given index. */
export function getBattleCharacterChainStart(args: {
  items: TaskItem[]
  character: Character
  skillLoadout: SkillLoadout
  nowMs: number
  fromIndex: number
}): BattleCharacter {
  let battleCharacter = characterToBattleCharacter(args.character, args.skillLoadout)
  const live = getLiveCharacterCombatState(args.items, args.nowMs)

  if (live) {
    battleCharacter = scaleBattleCharacterHpToNewMax({
      character: battleCharacter,
      currentHp: live.hp,
      currentMaxHp: live.totalHp,
    })
  } else {
    battleCharacter = {
      ...battleCharacter,
      hp: Math.min(args.character.hp, battleCharacter.maxHp),
    }
  }

  for (let index = 0; index < args.fromIndex; index += 1) {
    const task = args.items[index]

    if (task.kind === 'resurrection' && args.nowMs >= task.endsAt) {
      battleCharacter = restoreBattleCharacterAfterResurrection(battleCharacter)
      continue
    }

    if (task.kind !== 'battle' && task.kind !== 'dungeon' && task.kind !== 'boss') {
      continue
    }

    if (args.nowMs >= task.endsAt) {
      battleCharacter = advancePastCompletedCombatTask(battleCharacter, task, task.endsAt)
    }
  }

  return battleCharacter
}