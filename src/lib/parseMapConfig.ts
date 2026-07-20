import { parse } from 'yaml'
import type { MapConfig } from '@/types/mapConfig'
import type { MapPart } from '@/types/mapPart'

type RawMapConfig = {
  size?: unknown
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

  if (!Array.isArray(raw.parts) || !raw.parts.every(isMapPart)) {
    throw new Error('Map config "parts" must be an array of map parts.')
  }

  return {
    size: raw.size,
    parts: raw.parts,
  }
}
