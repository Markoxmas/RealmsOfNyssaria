import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { findShortestTimeTravelPath } from '@/lib/map/findShortestTimeTravelPath'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { resolveOwnedMounts } from '@/lib/mounts/resolveOwnedMounts'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

export function canTravelBetweenMapLocations(args: {
  from: CharacterMapLocation
  to: CharacterMapLocation
  travelSpeed: number
  ownedMountIds: string[]
}): boolean {
  if (areCharacterMapLocationsEqual(args.from, args.to)) {
    return true
  }

  const path = findShortestTimeTravelPath({
    from: args.from,
    to: args.to,
    travelSpeed: args.travelSpeed,
    mapParts: defaultMapConfig.parts,
    partsById: mapPartPositionsById,
    tileGridSize: defaultMapConfig.tileGridSize,
    tilesByPartId: defaultMapPartTilesById,
    travelConfig: defaultGameConfig.travel,
    ownedMounts: resolveOwnedMounts(args.ownedMountIds),
  })

  return path !== undefined && path.length >= 2
}
