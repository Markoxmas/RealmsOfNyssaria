import { describe, expect, it } from 'vitest'
import { calculateCharacterTotalHp } from '@/lib/character/calculateCharacterTotalHp'

describe('calculateCharacterTotalHp', () => {
  it('combines scaled base hp with STA contribution', () => {
    expect(
      calculateCharacterTotalHp({ baseHp: 100, hpConst: 1, level: 1, sta: 20 }),
    ).toBe(200)
  })
})
