import { parse } from 'yaml'
import { characterRatingStatIds } from '@/lib/character/characterRatingStatIds'
import { isMapTerrainType } from '@/lib/map/isMapTerrainType'
import { mapTerrainTypeIds } from '@/types/map/mapTerrainType'
import { parseSchedulingRootDay } from '@/lib/game/parseSchedulingRootDay'
import type { GameConfig, GameTravelTerrainMinutesPerTile } from '@/types/game/gameTravelConfig'
import type { GameRatingPerPercentConfig } from '@/types/game/gameRatingConversionConfig'

type RawGameConfig = {
  scheduling?: {
    rootDay?: unknown
  }
  combat?: {
    resurrectionSeconds?: unknown
    maxSingleFightSeconds?: unknown
  }
  character?: {
    leveling?: {
      maxLevel?: unknown
      baseExp?: unknown
      expConst?: unknown
    }
    ratingPerPercent?: unknown
  }
  inventory?: {
    slotCount?: unknown
  }
  equipment?: {
    fusionStatIncreasePercent?: unknown
  }
  travel?: {
    referenceTravelSpeed?: unknown
    terrainMinutesPerTile?: unknown
  }
}

function isPositiveFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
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

function parseRatingPerPercent(value: unknown): GameRatingPerPercentConfig {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Game config must include character.ratingPerPercent.')
  }

  const raw = value as Record<string, unknown>
  const result = {} as GameRatingPerPercentConfig

  for (const statId of characterRatingStatIds) {
    const ratingPerPercent = raw[statId]
    if (!isPositiveFiniteNumber(ratingPerPercent)) {
      throw new Error(
        `Game config character.ratingPerPercent.${statId} must be a positive number.`,
      )
    }
    result[statId] = ratingPerPercent
  }

  for (const key of Object.keys(raw)) {
    if (!characterRatingStatIds.includes(key as (typeof characterRatingStatIds)[number])) {
      throw new Error(`Game config character.ratingPerPercent has unknown key "${key}".`)
    }
  }

  return result
}

function parseCharacterLeveling(raw: RawGameConfig['character']): GameConfig['character'] {
  if (raw?.leveling === undefined) {
    throw new Error('Game config must include character.leveling.')
  }

  const { maxLevel, baseExp, expConst } = raw.leveling
  if (!isPositiveInteger(maxLevel)) {
    throw new Error('Game config character.leveling.maxLevel must be a positive integer.')
  }
  if (!isPositiveInteger(baseExp)) {
    throw new Error('Game config character.leveling.baseExp must be a positive integer.')
  }
  if (!isPositiveFiniteNumber(expConst)) {
    throw new Error('Game config character.leveling.expConst must be a positive number.')
  }

  return {
    leveling: {
      maxLevel,
      baseExp,
      expConst,
    },
    ratingPerPercent: parseRatingPerPercent(raw.ratingPerPercent),
  }
}

function parseEquipment(raw: RawGameConfig['equipment']): GameConfig['equipment'] {
  if (raw === undefined) {
    throw new Error('Game config must include an "equipment" section.')
  }

  const fusionStatIncreasePercent = raw.fusionStatIncreasePercent
  if (!isPositiveFiniteNumber(fusionStatIncreasePercent)) {
    throw new Error(
      'Game config equipment.fusionStatIncreasePercent must be a positive number.',
    )
  }

  return { fusionStatIncreasePercent }
}

function parseInventory(raw: RawGameConfig['inventory']): GameConfig['inventory'] {
  if (raw === undefined) {
    throw new Error('Game config must include an "inventory" section.')
  }

  const slotCount = raw.slotCount
  if (!isPositiveInteger(slotCount)) {
    throw new Error('Game config inventory.slotCount must be a positive integer.')
  }

  return { slotCount }
}

function parseCombat(raw: RawGameConfig['combat']): GameConfig['combat'] {
  if (raw === undefined) {
    throw new Error('Game config must include a "combat" section.')
  }

  const resurrectionSeconds = raw.resurrectionSeconds
  if (!isPositiveInteger(resurrectionSeconds)) {
    throw new Error('Game config combat.resurrectionSeconds must be a positive integer.')
  }

  const maxSingleFightSeconds = raw.maxSingleFightSeconds
  if (!isPositiveInteger(maxSingleFightSeconds)) {
    throw new Error('Game config combat.maxSingleFightSeconds must be a positive integer.')
  }

  return { resurrectionSeconds, maxSingleFightSeconds }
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

  if (raw.scheduling?.rootDay === undefined) {
    throw new Error('Game config must include scheduling.rootDay.')
  }

  const scheduling = parseSchedulingRootDay(raw.scheduling.rootDay)

  return {
    scheduling,
    combat: parseCombat(raw.combat),
    character: parseCharacterLeveling(raw.character),
    inventory: parseInventory(raw.inventory),
    equipment: parseEquipment(raw.equipment),
    travel: {
      referenceTravelSpeed,
      terrainMinutesPerTile: parseTerrainMinutesPerTile(raw.travel.terrainMinutesPerTile),
    },
  }
}