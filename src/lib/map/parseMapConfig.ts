import { parse } from 'yaml'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapPart } from '@/types/map/mapPart'

type RawMapConfig = {
  size?: unknown
  tileGridSize?: unknown
  backgroundAsset?: unknown
  parts?: unknown
}

function isMapPart(value: unknown): value is MapPart {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const part = value as Record<string, unknown>
  return (
    typeof part.id === 'string' &&
    typeof part.name === 'string' &&
    typeof part.row === 'number' &&
    Number.isInteger(part.row) &&
    typeof part.col === 'number' &&
    Number.isInteger(part.col)
  )
}

export function parseMapConfig(yamlText: string): MapConfig {
  const raw = parse(yamlText) as RawMapConfig

  if (typeof raw.size !== 'number' || !Number.isInteger(raw.size) || raw.size < 1) {
    throw new Error('Map config "size" must be a positive whole number.')
  }

  if (
    typeof raw.tileGridSize !== 'number' ||
    !Number.isInteger(raw.tileGridSize) ||
    raw.tileGridSize < 1
  ) {
    throw new Error('Map config "tileGridSize" must be a positive whole number.')
  }

  if (typeof raw.backgroundAsset !== 'string' || raw.backgroundAsset.length === 0) {
    throw new Error('Map config "backgroundAsset" must be a non-empty string.')
  }

  if (!Array.isArray(raw.parts) || !raw.parts.every(isMapPart)) {
    throw new Error('Map config "parts" must be an array of map parts.')
  }

  return {
    size: raw.size,
    tileGridSize: raw.tileGridSize,
    backgroundAsset: raw.backgroundAsset,
    parts: raw.parts,
  }
}
