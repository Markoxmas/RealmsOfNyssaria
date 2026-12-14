import type { MapConfig } from '@/types/map/mapConfig'

export function getMapPartPositionsById(
  mapConfig: MapConfig,
): Record<string, { row: number; col: number }> {
  return Object.fromEntries(
    mapConfig.parts.map((part) => [part.id, { row: part.row, col: part.col }]),
  )
}