import type { WorldPolylinePoint } from '@/lib/map/buildContinuousTravelPolylineWorld'
import type { MapPart } from '@/types/map/mapPart'

export type MapTravelPathSegmentPercent = {
  x1: number
  y1: number
  x2: number
  y2: number
}

function worldToLocalTileUnits(
  world: WorldPolylinePoint,
  part: MapPart,
  tileGridSize: number,
): { row: number; col: number } {
  return {
    row: world.row - part.row * tileGridSize,
    col: world.col - part.col * tileGridSize,
  }
}

function localTileUnitsToPercent(
  local: { row: number; col: number },
  tileGridSize: number,
): { x: number; y: number } {
  const cellPercent = 100 / tileGridSize
  return {
    x: (local.col + 0.5) * cellPercent,
    y: (local.row + 0.5) * cellPercent,
  }
}

/** Clip one segment to the part tile rectangle (inclusive of boundary crossings). */
function clipSegmentToPartTileRect(
  start: { row: number; col: number },
  end: { row: number; col: number },
  tileGridSize: number,
): { start: { row: number; col: number }; end: { row: number; col: number } } | undefined {
  let x0 = start.col
  let y0 = start.row
  let x1 = end.col
  let y1 = end.row

  const min = -0.5
  const max = tileGridSize - 0.5

  const dx = x1 - x0
  const dy = y1 - y0
  let t0 = 0
  let t1 = 1

  const edges = [
    { p: -dx, q: x0 - min },
    { p: dx, q: max - x0 },
    { p: -dy, q: y0 - min },
    { p: dy, q: max - y0 },
  ]

  for (const { p, q } of edges) {
    if (p === 0) {
      if (q < 0) {
        return undefined
      }
      continue
    }

    const t = q / p
    if (p < 0) {
      if (t > t1) {
        return undefined
      }
      if (t > t0) {
        t0 = t
      }
    } else if (t < t0) {
      return undefined
    } else if (t < t1) {
      t1 = t
    }
  }

  if (t0 > t1) {
    return undefined
  }

  return {
    start: { row: y0 + t0 * dy, col: x0 + t0 * dx },
    end: { row: y0 + t1 * dy, col: x0 + t1 * dx },
  }
}

export function clipWorldPolylineToMapPartSegments(
  worldPolyline: WorldPolylinePoint[],
  part: MapPart,
  tileGridSize: number,
): MapTravelPathSegmentPercent[] {
  const segments: MapTravelPathSegmentPercent[] = []

  for (let index = 0; index < worldPolyline.length - 1; index += 1) {
    const startLocal = worldToLocalTileUnits(worldPolyline[index], part, tileGridSize)
    const endLocal = worldToLocalTileUnits(worldPolyline[index + 1], part, tileGridSize)

    const clipped = clipSegmentToPartTileRect(startLocal, endLocal, tileGridSize)
    if (!clipped) {
      continue
    }

    const from = localTileUnitsToPercent(clipped.start, tileGridSize)
    const to = localTileUnitsToPercent(clipped.end, tileGridSize)

    if (from.x === to.x && from.y === to.y) {
      continue
    }

    segments.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y })
  }

  return segments
}