import { deterministicKillsForDropGoal } from '@/lib/battle/deterministicKillsForDropGoal'
import { simulateBattleDeterministic } from '@/lib/battle/simulateBattleDeterministic'
import { applyExpGain } from '@/lib/character/applyExpGain'
import type { BattleCharacter } from '@/types/battle/battleCharacter'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'

export type EstimateDeterministicBattleTaskDurationMsArgs = {
  character: BattleCharacter
  monster: BattleCombatant
  monsterExp: number
  startedAt: number
  /** Fixed kill count (non-collect tasks). */
  killCount: number
  itemDrops?: MonsterItemDrop[]
  collectItemId?: string
  collectItemAmount?: number
}

/**
 * Runs a deterministic battle-chain simulation (no RNG) and returns total duration in ms.
 */
export function estimateDeterministicBattleTaskDurationMs(
  args: EstimateDeterministicBattleTaskDurationMsArgs,
): number {
  let killTarget = Math.max(0, args.killCount)

  if (args.collectItemId !== undefined && args.collectItemAmount !== undefined) {
    const dropRate =
      args.itemDrops?.find((entry) => entry.id === args.collectItemId)?.dropRate ?? 0
    killTarget = deterministicKillsForDropGoal(args.collectItemAmount, dropRate)
  }

  if (killTarget === 0) {
    return 0
  }

  let cursor = args.startedAt
  let character: BattleCharacter = { ...args.character }

  for (let battleIndex = 0; battleIndex < killTarget; battleIndex += 1) {
    if (character.hp <= 0) {
      break
    }

    const battle = simulateBattleDeterministic({
      character,
      monster: args.monster,
      startedAt: cursor,
      battleIndex,
    })

    character = {
      ...character,
      hp: battle.characterHp,
      shield: battle.characterShield,
    }
    cursor = battle.endedAt

    if (battle.outcome !== 'characterWon') {
      break
    }

    character = applyExpGain(character, args.monsterExp)
  }

  return Math.max(0, cursor - args.startedAt)
}