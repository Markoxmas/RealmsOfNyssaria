import { describe, expect, it } from 'vitest'
import {
  starterNearMaxLevelEnabled,
  starterNearMaxLevelMonkeyExp,
  starterNearMaxLevelMonkeyKillsToLevel,
} from '@/app/starterNearMaxLevelEnabled'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { getGameClass } from '@/lib/character/getGameClass'

describe('createInitialCharacter', () => {
  it('creates a mage with full hp and computed combat stats from config', () => {
    const character = createInitialCharacter()
    const gameClass = getGameClass('mage')
    const { maxLevel, baseExp, expConst } = defaultGameConfig.character.leveling

    expect(character.name).toBe('Nyssario')
    expect(character.classId).toBe('mage')
    expect(character.subclassId).toBe('dark-mage')
    if (starterNearMaxLevelEnabled) {
      expect(character.level).toBe(maxLevel - 1)
      const expToLevel = expRequiredForLevel(baseExp, expConst, character.level)
      expect(character.exp).toBe(
        expToLevel - starterNearMaxLevelMonkeyExp * starterNearMaxLevelMonkeyKillsToLevel,
      )
    } else {
      expect(character.level).toBe(1)
      expect(character.str).toBe(gameClass.starting.str)
    }
    expect(character.baseExp).toBe(baseExp)
    expect(character.hp).toBe(character.totalHp)
    expect(character.atk).toBeGreaterThan(0)
    expect(character.baseTravelSpeed).toBe(defaultGameConfig.travel.referenceTravelSpeed)
    expect(character.travelSpeed).toBe(character.baseTravelSpeed)
    expect(character.equipment.mount).toBeNull()
    expect(character.mapLocation).toEqual(defaultCharacterMapLocation)
  })
})