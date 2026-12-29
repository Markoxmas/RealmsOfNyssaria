import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { buildTravelNavGrid } from '@/lib/map/buildTravelNavGrid'
import { characterMapLocationKey } from '@/lib/map/characterMapLocationKey'
import { getAdjacentCharacterMapLocations } from '@/lib/map/getAdjacentCharacterMapLocations'
import { getManhattanWorldDistance } from '@/lib/map/getManhattanWorldDistance'
import { getTravelNavMinEnterMs } from '@/lib/map/getTravelNavMinEnterMs'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapPart } from '@/types/map/mapPart'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { TravelNavCell } from '@/types/map/travelNavCell'
import type { Mount } from '@/types/mounts/mount'

type OpenNode = {
  key: string
  g: number
  f: number
}

function reconstructPath(
  goalKey: string,
  cameFrom: Record<string, string>,
  navGrid: Record<string, TravelNavCell>,
): CharacterMapLocation[] {
  const keys = [goalKey]
  let current = goalKey

  while (cameFrom[current]) {
    current = cameFrom[current]
    keys.push(current)
  }

  keys.reverse()
  return keys.flatMap((key) => {
    const cell = navGrid[key]
    return cell ? [cell.location] : []
  })
}

function canEnterTravelNavCell(
  cell: TravelNavCell,
  goal: CharacterMapLocation,
): boolean {
  if (cell.traversable) {
    return true
  }

  // Destination may sit on a blocked object (shop, dungeon, hut).
  return (
    cell.terrainType === 'object' && areCharacterMapLocationsEqual(cell.location, goal)
  )
}

/**
 * A* shortest-time path on the 4-connected world grid.
 * Returns undefined when the destination is unreachable.
 */
export function findShortestTimeTravelPath(args: {
  from: CharacterMapLocation
  to: CharacterMapLocation
  travelSpeed: number
  mapParts: MapPart[]
  partsById: Record<string, { row: number; col: number }>
  tileGridSize: number
  tilesByPartId: Record<string, MapTilePlacement[]>
  travelConfig: GameTravelConfig
  ownedMounts: Mount[]
}): CharacterMapLocation[] | undefined {
  if (areCharacterMapLocationsEqual(args.from, args.to)) {
    return [args.from]
  }

  const navGrid = buildTravelNavGrid({
    mapParts: args.mapParts,
    tileGridSize: args.tileGridSize,
    tilesByPartId: args.tilesByPartId,
    travelSpeed: args.travelSpeed,
    travelConfig: args.travelConfig,
    ownedMounts: args.ownedMounts,
  })

  const startKey = characterMapLocationKey(args.from)
  const goalKey = characterMapLocationKey(args.to)
  if (!navGrid[startKey] || !navGrid[goalKey]) {
    return undefined
  }

  const minEnterMs = getTravelNavMinEnterMs(navGrid)
  const open: OpenNode[] = [
    {
      key: startKey,
      g: 0,
      f: getManhattanWorldDistance(args.from, args.to, args.partsById, args.tileGridSize) * minEnterMs,
    },
  ]
  const gScore: Record<string, number> = { [startKey]: 0 }
  const cameFrom: Record<string, string> = {}
  const closed = new Set<string>()

  while (open.length > 0) {
    let bestIndex = 0
    for (let index = 1; index < open.length; index += 1) {
      const candidate = open[index]
      const best = open[bestIndex]
      if (!candidate || !best) {
        continue
      }
      if (candidate.f < best.f || (candidate.f === best.f && candidate.g > best.g)) {
        bestIndex = index
      }
    }

    const current = open.splice(bestIndex, 1)[0]
    if (!current || closed.has(current.key)) {
      continue
    }

    if (current.key === goalKey) {
      return reconstructPath(goalKey, cameFrom, navGrid)
    }

    closed.add(current.key)
    const currentCell = navGrid[current.key]
    if (!currentCell) {
      continue
    }

    const neighbors = getAdjacentCharacterMapLocations(
      currentCell.location,
      args.mapParts,
      args.partsById,
      args.tileGridSize,
    )

    for (const neighbor of neighbors) {
      const neighborKey = characterMapLocationKey(neighbor)
      const neighborCell = navGrid[neighborKey]
      if (!neighborCell || closed.has(neighborKey)) {
        continue
      }
      if (!canEnterTravelNavCell(neighborCell, args.to)) {
        continue
      }

      const tentativeG = current.g + neighborCell.enterMs
      const knownG = gScore[neighborKey]
      if (knownG !== undefined && tentativeG >= knownG) {
        continue
      }

      cameFrom[neighborKey] = current.key
      gScore[neighborKey] = tentativeG
      const heuristic =
        getManhattanWorldDistance(neighbor, args.to, args.partsById, args.tileGridSize) * minEnterMs
      open.push({
        key: neighborKey,
        g: tentativeG,
        f: tentativeG + heuristic,
      })
    }
  }

  return undefined
}
