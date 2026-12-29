import { parse } from 'yaml'
import type { CharacterSkin } from '@/types/character/characterSkin'
import type { SkinsConfig } from '@/types/character/skinsConfig'

type RawSkinsConfig = {
  skins?: unknown
}

function isCharacterSkin(value: unknown): value is CharacterSkin {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const skin = value as Record<string, unknown>

  return (
    typeof skin.id === 'string' &&
    skin.id.length > 0 &&
    typeof skin.image === 'string' &&
    skin.image.length > 0
  )
}

export function parseSkinsConfig(yamlText: string): SkinsConfig {
  const raw = parse(yamlText) as RawSkinsConfig

  if (!Array.isArray(raw.skins) || !raw.skins.every(isCharacterSkin)) {
    throw new Error('Skins config "skins" must be an array of skins.')
  }

  const ids = raw.skins.map((skin) => skin.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Skins config skin ids must be unique.')
  }

  return {
    skins: raw.skins,
  }
}