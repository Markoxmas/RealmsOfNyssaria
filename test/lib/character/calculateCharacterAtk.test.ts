import { describe, expect, it } from 'vitest'
import { atkPerPrimaryAttribute } from '@/lib/character/atkPerPrimaryAttribute'
import { calculateCharacterAtk } from '@/lib/character/calculateCharacterAtk'

describe('calculateCharacterAtk', () => {
  it('adds primary attribute scaling to level-scaled base atk', () => {
    const sta = 15
    const str = 25

    expect(
      calculateCharacterAtk({
        classId: 'warrior',
        str,
        sta,
        int: 10,
        dex: 10,
        baseAtk: 10,
        atkConst: 1,
        level: 1,
      }),
    ).toBe(10 + str * atkPerPrimaryAttribute)
  })
})
