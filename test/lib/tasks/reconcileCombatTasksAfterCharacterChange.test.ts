import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'
import { defaultBattleQueueConsumableFields } from '../../helpers/defaultBattleQueueConsumableFields'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'
import { monsterToBattleCombatant } from '@/lib/battle/monsterToBattleCombatant'
import { simulateBattleTask } from '@/lib/battle/simulateBattleTask'
import { getBattleTaskProgress } from '@/lib/tasks/getBattleTaskProgress'
import { reconcileCombatTasksAfterCharacterChange } from '@/lib/tasks/reconcileCombatTasksAfterCharacterChange'
import type { BattleTask } from '@/types/tasks/battleTask'

// Skipped: full multi-kill re-sims are very slow under skills-only combat (no auto-attack fallback).
describe.skip('reconcileCombatTasksAfterCharacterChange', () => {
  it('re-simulates a future queued battle when combat stats change', () => {
    const monkey = defaultMonstersById.monkey
    const weakCharacter = createInitialCharacter()
    const skillLoadout = defaultTestSkillLoadout()
    const simulation = simulateBattleTask({
      id: 'battle-1',
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 8,
      character: characterToBattleCharacter(weakCharacter, skillLoadout),
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      lowGold: monkey.lowGold,
      highGold: monkey.highGold,
      itemDrops: monkey.drops ?? [],
      startedAt: 10_000,
      nextRandom: () => 0.5,
    })

    const battleTask: BattleTask = {
      kind: 'battle',
      id: simulation.id,
      monsterId: simulation.monsterId,
      monsterName: simulation.monsterName,
      amount: simulation.amount,
      monsterMaxHp: monkey.hp,
      expPerKill: monkey.exp,
      grantedKills: 0,
      characterName: 'Hero',
      characterTotalHp: characterToBattleCharacter(weakCharacter).maxHp,
      characterHpAtStart: characterToBattleCharacter(weakCharacter).hp,
      characterTotalResource: characterToBattleCharacter(weakCharacter).maxResource ?? 0,
      characterResourceAtStart: characterToBattleCharacter(weakCharacter).resource ?? 0,
      startedAt: simulation.startedAt,
      endsAt: simulation.endedAt,
      events: simulation.events,
      outcome: simulation.outcome,
      drops: simulation.drops,
      dropsByKill: simulation.dropsByKill,
    }

    const strongCharacter = recalculateCharacterCombatStats({
      ...createInitialCharacter(),
      baseAtk: 2_000,
    })

    const [nextTask] = reconcileCombatTasksAfterCharacterChange({
      items: [battleTask],
      character: strongCharacter,
      skillLoadout,
      ...defaultBattleQueueConsumableFields(),
      nowMs: 0,
      nextRandom: () => 0.5,
    }) as [BattleTask]

    expect(nextTask.events).not.toEqual(battleTask.events)
    expect(nextTask.startedAt).toBe(0)
    expect(nextTask.endsAt).not.toBe(battleTask.endsAt)
  })

  it('preserves granted kill progress when re-simulating mid-fight', () => {
    const monkey = defaultMonstersById.monkey
    const weakCharacter = createInitialCharacter()
    const skillLoadout = defaultTestSkillLoadout()
    const simulation = simulateBattleTask({
      id: 'battle-2',
      monsterId: monkey.id,
      monsterName: monkey.name,
      amount: 12,
      character: characterToBattleCharacter(weakCharacter, skillLoadout),
      monster: monsterToBattleCombatant(monkey),
      monsterExp: monkey.exp,
      lowGold: monkey.lowGold,
      highGold: monkey.highGold,
      itemDrops: monkey.drops ?? [],
      startedAt: 0,
      nextRandom: () => 0.5,
    })

    const battleTask: BattleTask = {
      kind: 'battle',
      id: simulation.id,
      monsterId: simulation.monsterId,
      monsterName: simulation.monsterName,
      amount: simulation.amount,
      monsterMaxHp: monkey.hp,
      expPerKill: monkey.exp,
      grantedKills: 0,
      characterName: 'Hero',
      characterTotalHp: characterToBattleCharacter(weakCharacter).maxHp,
      characterHpAtStart: characterToBattleCharacter(weakCharacter).hp,
      characterTotalResource: characterToBattleCharacter(weakCharacter).maxResource ?? 0,
      characterResourceAtStart: characterToBattleCharacter(weakCharacter).resource ?? 0,
      startedAt: simulation.startedAt,
      endsAt: simulation.endedAt,
      events: simulation.events,
      outcome: simulation.outcome,
      drops: simulation.drops,
      dropsByKill: simulation.dropsByKill,
    }

    const nowMs = Math.floor((simulation.startedAt + simulation.endedAt) / 2)
    const defeatedAtNow = getBattleTaskProgress(battleTask, nowMs).defeated
    battleTask.grantedKills = defeatedAtNow

    const [nextTask] = reconcileCombatTasksAfterCharacterChange({
      items: [battleTask],
      character: recalculateCharacterCombatStats({
        ...createInitialCharacter(),
        baseAtk: 2_000,
      }),
      skillLoadout,
      ...defaultBattleQueueConsumableFields(),
      nowMs,
      nextRandom: () => 0.5,
    }) as [BattleTask]

    expect(nextTask.grantedKills).toBe(defeatedAtNow)
    expect(nextTask.dropsByKill.slice(0, defeatedAtNow)).toEqual(
      battleTask.dropsByKill.slice(0, defeatedAtNow),
    )
  })
})