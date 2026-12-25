import { simulateBattleDeterministic } from '@/lib/battle/simulateBattleDeterministic'
import { applyBattleCharacterExpGain } from '@/lib/battle/applyBattleCharacterExpGain'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { BattleSkillRuntimeState } from '@/types/battle/battleSkillRuntimeState'

export function estimateDeterministicDungeonTaskDurationMs(args: {
  character: BattleCharacter
  monsters: BattleCombatant[]
  monsterExpPerFight: number[]
  startedAt: number
  totalFightCount: number
  /** How many fights are already done in this task segment. */
  defeatedFights: number
}): number {
  const sequenceLen = args.monsters.length
  if (sequenceLen === 0) {
    return 0
  }

  const remainingFights = Math.max(0, args.totalFightCount - args.defeatedFights)
  if (remainingFights === 0) {
    return 0
  }

  let cursor = args.startedAt
  let character: BattleCharacter = { ...args.character }
  let fightIndex = args.defeatedFights
  let characterSkillState: BattleSkillRuntimeState | undefined

  for (let remaining = remainingFights; remaining > 0; remaining -= 1) {
    if (character.hp <= 0) {
      break
    }

    const monsterIndex = fightIndex % sequenceLen
    const monster = args.monsters[monsterIndex]!
    const exp = args.monsterExpPerFight[monsterIndex] ?? 0

    const battle = simulateBattleDeterministic({
      character,
      monster,
      startedAt: cursor,
      battleIndex: fightIndex,
      characterSkillState,
    })
    characterSkillState = battle.characterSkillState

    character = {
      ...character,
      hp: battle.characterHp,
      shield: battle.characterShield,
    }
    cursor = battle.endedAt
    fightIndex += 1

    if (battle.outcome !== 'characterWon') {
      break
    }

    character = applyBattleCharacterExpGain(character, exp)
  }

  return Math.max(0, cursor - args.startedAt)
}