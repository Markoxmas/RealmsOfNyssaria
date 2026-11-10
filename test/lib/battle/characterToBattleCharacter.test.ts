import { describe, expect, it } from 'vitest'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'

describe('characterToBattleCharacter', () => {
  it('snapshots combat stats from the initial warrior character', () => {
    const character = createInitialCharacter()
    const battle = characterToBattleCharacter(character)

    expect(battle.classId).toBe('warrior')
    expect(battle.damageType).toBe('physical')
    expect(battle.level).toBe(character.level)
    expect(battle.maxHp).toBe(character.totalHp)
    expect(battle.hp).toBe(character.hp)
    expect(battle.atk).toBe(character.atk)
    expect(battle.atkIntervalMs).toBeGreaterThan(0)
  })
})
