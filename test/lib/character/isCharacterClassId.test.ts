import { describe, expect, it } from 'vitest'
import { isCharacterClassId } from '@/lib/character/isCharacterClassId'

describe('isCharacterClassId', () => {
  it('accepts known class ids', () => {
    expect(isCharacterClassId('warrior')).toBe(true)
    expect(isCharacterClassId('ranger')).toBe(true)
  })

  it('rejects unknown strings', () => {
    expect(isCharacterClassId('paladin')).toBe(false)
    expect(isCharacterClassId(1)).toBe(false)
  })
})
