import { describe, expect, it } from 'vitest'
import { getDungeonFightAtIndex } from '@/lib/dungeons/getDungeonFightAtIndex'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'

const sequence: DungeonFightInfo[] = [
  { monsterId: 'monkey', monsterName: 'Monkey', monsterMaxHp: 50, exp: 30 },
  { monsterId: 'pirate', monsterName: 'Pirate', monsterMaxHp: 60, exp: 70 },
]

describe('getDungeonFightAtIndex', () => {
  it('returns the fight at the given index within the sequence', () => {
    expect(getDungeonFightAtIndex({ sequence }, 0)).toBe(sequence[0])
    expect(getDungeonFightAtIndex({ sequence }, 1)).toBe(sequence[1])
  })

  it('wraps the index with modulo when it exceeds the sequence length', () => {
    expect(getDungeonFightAtIndex({ sequence }, 2)).toBe(sequence[0])
    expect(getDungeonFightAtIndex({ sequence }, 3)).toBe(sequence[1])
  })

  it('returns undefined when the sequence is empty', () => {
    expect(getDungeonFightAtIndex({ sequence: [] }, 0)).toBeUndefined()
  })
})
