import { describe, expect, it } from 'vitest'
import { getDungeonTotalFights } from '@/lib/dungeons/getDungeonTotalFights'
import type { DungeonFightInfo } from '@/types/tasks/dungeonFightInfo'

const sampleSequence: DungeonFightInfo[] = [
  { monsterId: 'monkey', monsterName: 'Monkey', monsterMaxHp: 50, exp: 30 },
  { monsterId: 'pirate', monsterName: 'Pirate', monsterMaxHp: 60, exp: 70 },
]

describe('getDungeonTotalFights', () => {
  it('returns runs multiplied by monsters per run', () => {
    expect(getDungeonTotalFights({ amount: 2, sequence: sampleSequence })).toBe(4)
  })

  it('returns zero when amount is zero', () => {
    expect(getDungeonTotalFights({ amount: 0, sequence: sampleSequence })).toBe(0)
  })

  it('returns zero when the sequence is empty', () => {
    expect(getDungeonTotalFights({ amount: 3, sequence: [] })).toBe(0)
  })
})
