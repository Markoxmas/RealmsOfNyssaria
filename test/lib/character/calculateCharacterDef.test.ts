import { describe, expect, it } from 'vitest'
import { calculateCharacterDef } from '@/lib/character/calculateCharacterDef'

describe('calculateCharacterDef', () => {
  it('combines scaled base def with STA contribution', () => {
    expect(
      calculateCharacterDef({ baseDef: 5, defConst: 1, level: 1, sta: 20 }),
    ).toBe(25)
  })
})
