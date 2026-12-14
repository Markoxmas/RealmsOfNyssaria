import { defaultMapConfig } from '@/config/default/loaders/map'
import { areCharacterMapLocationsEqual } from '@/lib/map/areCharacterMapLocationsEqual'
import { buildContinuousTravelPolylineWorld } from '@/lib/map/buildContinuousTravelPolylineWorld'
import { buildManhattanTravelPath } from '@/lib/map/buildManhattanTravelPath'
import {
  clipWorldPolylineToMapPartSegments,
  type MapTravelPathSegmentPercent,
} from '@/lib/map/clipWorldPolylineToMapPartSegments'
import { getMapLocationAfterPartialTravel } from '@/lib/map/getMapLocationAfterPartialTravel'
import { getMapPartPositionsById } from '@/lib/map/getMapPartPositionsById'
import { isTravelTaskInProgress } from '@/lib/tasks/getTaskActivityLocation'
import type { TaskItem } from '@/types/tasks/taskItem'

const mapPartPositionsById = getMapPartPositionsById(defaultMapConfig)

export type { MapTravelPathSegmentPercent }

export function getTravelPathLineSegmentsForMapPart(
  tasks: TaskItem[],
  nowMs: number,
  partId: string,
): MapTravelPathSegmentPercent[] | undefined {
  const activeTravel = tasks.find(
    (task) => task.kind === 'travel' && isTravelTaskInProgress(task, nowMs),
  )

  if (!activeTravel || activeTravel.kind !== 'travel') {
    return undefined
  }

  const part = defaultMapConfig.parts.find((candidate) => candidate.id === partId)
  if (!part) {
    return undefined
  }

  const from = {
    partId: activeTravel.fromPartId,
    row: activeTravel.fromRow,
    col: activeTravel.fromCol,
  }
  const to = {
    partId: activeTravel.toPartId,
    row: activeTravel.toRow,
    col: activeTravel.toCol,
  }

  const path = buildManhattanTravelPath(
    from,
    to,
    defaultMapConfig.parts,
    mapPartPositionsById,
    defaultMapConfig.tileGridSize,
  )

  const liveLocation =
    getMapLocationAfterPartialTravel({
      travelTask: activeTravel,
      nowMs,
      mapParts: defaultMapConfig.parts,
      partsById: mapPartPositionsById,
      tileGridSize: defaultMapConfig.tileGridSize,
    }) ?? from

  const startIndex = path.findIndex((point) => areCharacterMapLocationsEqual(point, liveLocation))
  const remainingPath = startIndex === -1 ? path : path.slice(startIndex)

  if (remainingPath.length < 2) {
    return undefined
  }

  const worldPolyline = buildContinuousTravelPolylineWorld(
    remainingPath,
    mapPartPositionsById,
    defaultMapConfig.tileGridSize,
  )

  const segments = clipWorldPolylineToMapPartSegments(
    worldPolyline,
    part,
    defaultMapConfig.tileGridSize,
  )

  if (segments.length === 0) {
    return undefined
  }

  return segments
}