import { describe, expect, it } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { recalculateCharacterCombatStats } from '@/lib/character/recalculateCharacterCombatStats'

describe('recalculateCharacterCombatStats', () => {
  it('recomputes atk def and totalHp from attributes', () => {
    const character = createInitialCharacter()
    const bumped = recalculateCharacterCombatStats({
      ...character,
      sta: character.sta + 10,
    })

    expect(bumped.totalHp).toBeGreaterThan(character.totalHp)
    expect(bumped.def).toBeGreaterThan(character.def)
    expect(bumped.hp).toBeLessThanOrEqual(bumped.totalHp)
  })
})
