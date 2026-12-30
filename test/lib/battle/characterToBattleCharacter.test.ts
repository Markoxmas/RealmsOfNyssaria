import { describe, expect, it } from 'vitest'
import { characterToBattleCharacter } from '@/lib/battle/characterToBattleCharacter'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { defaultTestSkillLoadout } from '../../helpers/defaultTestSkillLoadout'

describe('characterToBattleCharacter', () => {
  it('snapshots combat stats from the initial mage character', () => {
    const character = createInitialCharacter()
    const battle = characterToBattleCharacter(character, defaultTestSkillLoadout())

    expect(battle.classId).toBe('mage')
    expect(battle.level).toBe(character.level)
    expect(battle.maxHp).toBe(character.totalHp)
    expect(battle.hp).toBe(character.hp)
    expect(battle.atk).toBe(character.atk)
  })
})
