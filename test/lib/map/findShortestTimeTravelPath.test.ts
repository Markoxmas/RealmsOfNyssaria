import { describe, expect, it } from 'vitest'
import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultMountsById, defaultMountsConfig } from '@/config/default/loaders/mounts'
import { findShortestTimeTravelPath } from '@/lib/map/findShortestTimeTravelPath'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { getMapTerrainTypeAtLocation } from '@/lib/map/getMapTerrainTypeAtLocation'
import { getTravelPathDurationMs } from '@/lib/map/getTravelPathDurationMs'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { Mount } from '@/types/mounts/mount'

const partsById = getMapPartPositionsById(defaultMapConfig)
const allMounts = defaultMountsConfig.mounts
const noMounts: Mount[] = []
const palmForest: CharacterMapLocation = { partId: 'verdant-marches', row: 2, col: 3 }
const monkeysHut: CharacterMapLocation = { partId: 'verdant-marches', row: 6, col: 1 }

function findPath(
  from: CharacterMapLocation,
  to: CharacterMapLocation,
  ownedMounts: Mount[],
) {
  return findShortestTimeTravelPath({
    from,
    to,
    travelSpeed: 10,
    mapParts: defaultMapConfig.parts,
    partsById,
    tileGridSize: defaultMapConfig.tileGridSize,
    tilesByPartId: defaultMapPartTilesById,
    travelConfig: defaultGameConfig.travel,
    ownedMounts,
  })
}

describe('findShortestTimeTravelPath', () => {
  it('returns a path that ends on a blocked destination object', () => {
    const path = findPath(palmForest, monkeysHut, allMounts)

    expect(path).toBeDefined()
    expect(path?.[0]).toEqual(palmForest)
    expect(path?.at(-1)).toEqual(monkeysHut)
  })

  it('does not walk intermediate blocked objects', () => {
    const path = findPath(palmForest, monkeysHut, allMounts) ?? []
    const intermediate = path.slice(1, -1)

    for (const step of intermediate) {
      const terrain = getMapTerrainTypeAtLocation(step, defaultMapPartTilesById)
      expect(terrain).not.toBe('object')
    }
  })

  it('does not enter sea tiles without a sea mount', () => {
    const seaTile: CharacterMapLocation = { partId: 'verdant-marches', row: 0, col: 8 }
    const path = findPath(palmForest, seaTile, noMounts)

    expect(path).toBeUndefined()
  })

  it('can enter sea tiles when a sea mount is owned', () => {
    const seaMount = defaultMountsById['tidefin-seahorse']
    const seaTile: CharacterMapLocation = { partId: 'verdant-marches', row: 0, col: 8 }
    const path = findPath(palmForest, seaTile, seaMount ? [seaMount] : [])

    expect(path?.at(-1)).toEqual(seaTile)
    expect(
      path?.some(
        (step) => getMapTerrainTypeAtLocation(step, defaultMapPartTilesById) === 'sea',
      ),
    ).toBe(true)
  })

  it('does not enter mountain tiles without a mountain mount', () => {
    const mountainTile: CharacterMapLocation = { partId: 'verdant-marches', row: 0, col: 0 }
    const path = findPath(palmForest, mountainTile, noMounts)

    expect(path).toBeUndefined()
  })

  it('can enter mountain tiles when a mountain mount is owned', () => {
    const mountainMount = defaultMountsById['cloudwing-drake']
    const mountainTile: CharacterMapLocation = { partId: 'verdant-marches', row: 0, col: 0 }
    const path = findPath(palmForest, mountainTile, mountainMount ? [mountainMount] : [])

    expect(path?.at(-1)).toEqual(mountainTile)
  })
})

describe('getTravelPathDurationMs', () => {
  it('sums road minutes along a two-tile road segment at reference speed', () => {
    const path = findPath(
      palmForest,
      { partId: 'verdant-marches', row: 4, col: 3 },
      noMounts,
    )
    expect(path).toBeDefined()

    const durationMs = getTravelPathDurationMs({
      path: path ?? [],
      travelSpeed: 10,
      mapParts: defaultMapConfig.parts,
      tileGridSize: defaultMapConfig.tileGridSize,
      tilesByPartId: defaultMapPartTilesById,
      travelConfig: defaultGameConfig.travel,
      ownedMounts: noMounts,
    })

    expect(durationMs).toBe(2 * 60 * 1000)
  })

  it('shortens swamp travel when a swamp mount is owned', () => {
    const swampMount = defaultMountsById['bog-walker']
    const generalMount = defaultMountsById['steadfast-courser']
    const from: CharacterMapLocation = { partId: 'verdant-marches', row: 0, col: 7 }
    const to: CharacterMapLocation = { partId: 'verdant-marches', row: 1, col: 7 }

    const withoutMounts = getTravelPathDurationMs({
      path: [from, to],
      travelSpeed: 10,
      mapParts: defaultMapConfig.parts,
      tileGridSize: defaultMapConfig.tileGridSize,
      tilesByPartId: defaultMapPartTilesById,
      travelConfig: defaultGameConfig.travel,
      ownedMounts: generalMount ? [generalMount] : [],
    })
    const withSwampMount = getTravelPathDurationMs({
      path: [from, to],
      travelSpeed: 10,
      mapParts: defaultMapConfig.parts,
      tileGridSize: defaultMapConfig.tileGridSize,
      tilesByPartId: defaultMapPartTilesById,
      travelConfig: defaultGameConfig.travel,
      ownedMounts: [generalMount, swampMount].filter((mount): mount is Mount => mount !== undefined),
    })

    expect(withSwampMount).toBeLessThan(withoutMounts)
  })
})
