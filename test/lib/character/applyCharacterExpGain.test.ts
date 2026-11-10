import { describe, expect, it } from 'vitest'
import { applyCharacterExpGain } from '@/lib/character/applyCharacterExpGain'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'

describe('applyCharacterExpGain', () => {
  it('updates character level and combat stats after sufficient exp', () => {
    const character = createInitialCharacter()
    const next = applyCharacterExpGain(character, 100)

    expect(next.exp).toBe(0)
    expect(next.level).toBe(2)
    expect(next.hp).toBe(next.totalHp)
    expect(next.str).toBeGreaterThan(character.str)
  })
})
