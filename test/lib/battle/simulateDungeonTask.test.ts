import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { simulateDungeonTask } from '@/lib/battle/simulateDungeonTask'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

describe('simulateDungeonTask', () => {
  it('runs through the monster sequence for one dungeon run', () => {
    const result = simulateDungeonTask({
      id: 'dungeon-1',
      dungeonId: 'castle-of-dungeons',
      dungeonName: 'Castle of Dungeons',
      amount: 1,
      sequence: [defaultMonstersById.monkey, defaultMonstersById.pirate],
      character: createTestBattleCharacter(),
      startedAt: 100,
      nextRandom: () => 0.5,
    })

    expect(result.events.length).toBeGreaterThan(0)
    expect(result.outcome).toBe('characterWon')
    expect(result.endedAt).toBeGreaterThan(result.startedAt)
    expect(result.battlesCompleted).toBe(2)
    expect(result.sequence).toHaveLength(2)
  })
})
