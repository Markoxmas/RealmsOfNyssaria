import { describe, expect, it } from 'vitest'
import { calculateCharacterTotalResource } from '@/lib/character/calculateCharacterTotalResource'

describe('calculateCharacterTotalResource', () => {
  it('scales mage MP from INT like HP scales from STA', () => {
    expect(
      calculateCharacterTotalResource({
        classId: 'mage',
        resourceConst: 1,
        level: 1,
        str: 10,
        sta: 10,
        int: 20,
        dex: 10,
      }),
    ).toBe(200)
  })
})