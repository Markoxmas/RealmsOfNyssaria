import { parse } from 'yaml'
import { isMapTerrainType } from '@/lib/map/isMapTerrainType'
import { mapTerrainTypeIds } from '@/types/map/mapTerrainType'
import type { GameConfig, GameTravelTerrainMinutesPerTile } from '@/types/game/gameTravelConfig'

type RawGameConfig = {
  travel?: {
    referenceTravelSpeed?: unknown
    terrainMinutesPerTile?: unknown
  }
}

function isPositiveFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function parseTerrainMinutesPerTile(value: unknown): GameTravelTerrainMinutesPerTile {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Game config travel.terrainMinutesPerTile must be an object.')
  }

  const raw = value as Record<string, unknown>
  const result = {} as GameTravelTerrainMinutesPerTile

  for (const terrainId of mapTerrainTypeIds) {
    const minutes = raw[terrainId]
    if (!isPositiveFiniteNumber(minutes)) {
      throw new Error(
        `Game config travel.terrainMinutesPerTile.${terrainId} must be a positive number.`,
      )
    }
    result[terrainId] = minutes
  }

  for (const key of Object.keys(raw)) {
    if (!isMapTerrainType(key)) {
      throw new Error(`Game config travel.terrainMinutesPerTile has unknown key "${key}".`)
    }
  }

  return result
}

export function parseGameConfig(yamlText: string): GameConfig {
  const raw = parse(yamlText) as RawGameConfig

  if (raw.travel === undefined) {
    throw new Error('Game config must include a "travel" section.')
  }

  const referenceTravelSpeed = raw.travel.referenceTravelSpeed
  if (!isPositiveFiniteNumber(referenceTravelSpeed)) {
    throw new Error('Game config travel.referenceTravelSpeed must be a positive number.')
  }

  return {
    travel: {
      referenceTravelSpeed,
      terrainMinutesPerTile: parseTerrainMinutesPerTile(raw.travel.terrainMinutesPerTile),
    },
  }
}