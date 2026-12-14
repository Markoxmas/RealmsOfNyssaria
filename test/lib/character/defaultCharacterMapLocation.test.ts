import { describe, expect, it } from 'vitest'
import { defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultCharacterMapLocation } from '@/lib/character/defaultCharacterMapLocation'

describe('defaultCharacterMapLocation', () => {
  it('starts at Palm Forest on Verdant Marches', () => {
    const tiles = defaultMapPartTilesById[defaultCharacterMapLocation.partId] ?? []
    const palmForest = tiles.find((tile) => tile.place === 'Palm Forest')

    expect(palmForest).toBeDefined()
    expect(defaultCharacterMapLocation.row).toBe(palmForest?.row)
    expect(defaultCharacterMapLocation.col).toBe(palmForest?.col)
  })
})