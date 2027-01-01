import { describe, expect, it } from 'vitest'
import { parseGameConfig } from '@/lib/game/parseGameConfig'

const baseGameYaml = `
scheduling:
  rootDay: '2026-12-31'

combat:
  resurrectionSeconds: 60
  maxSingleFightSeconds: 3600

character:
  leveling:
    maxLevel: 120
    baseExp: 100
    expConst: 1.1
  ratingPerPercent:
    haste: 30
    precision: 50
    ferocity: 50
    fortitude: 40
    vampirism: 25
    resistance: 40

inventory:
  slotCount: 100

equipment:
  fusionStatIncreasePercent: 10

travel:
  referenceTravelSpeed: 10
  terrainMinutesPerTile:
    road: 1
    grass: 2
    desert: 3
    swamp: 3
    sea: 3
    mountain: 2
    object: 2
`

describe('parseGameConfig', () => {
  it('parses character leveling, inventory, and travel', () => {
    const config = parseGameConfig(baseGameYaml)
    expect(config.scheduling.rootDay).toBe('2026-12-31')
    expect(config.scheduling.rootDayMs).toBe(new Date(2026, 11, 31, 0, 0, 0, 0).getTime())
    expect(config.equipment.fusionStatIncreasePercent).toBe(10)
    expect(config.combat.resurrectionSeconds).toBe(60)
    expect(config.combat.maxSingleFightSeconds).toBe(3600)
    expect(config.character.leveling.maxLevel).toBe(120)
    expect(config.character.ratingPerPercent.haste).toBe(30)
    expect(config.character.ratingPerPercent.precision).toBe(50)
    expect(config.character.leveling.baseExp).toBe(100)
    expect(config.inventory.slotCount).toBe(100)
    expect(config.travel.referenceTravelSpeed).toBe(10)
    expect(config.travel.terrainMinutesPerTile.road).toBe(1)
    expect(config.travel.terrainMinutesPerTile.grass).toBe(2)
  })

  it('requires every map terrain type', () => {
    expect(() =>
      parseGameConfig(`
scheduling:
  rootDay: '2026-12-31'
combat:
  resurrectionSeconds: 60
  maxSingleFightSeconds: 3600
character:
  leveling:
    maxLevel: 120
    baseExp: 100
    expConst: 1.1
  ratingPerPercent:
    haste: 30
    precision: 50
    ferocity: 50
    fortitude: 40
    vampirism: 25
    resistance: 40
inventory:
  slotCount: 100
equipment:
  fusionStatIncreasePercent: 10
travel:
  referenceTravelSpeed: 10
  terrainMinutesPerTile:
    road: 1
`),
    ).toThrow(/grass/)
  })
})