import skinsYaml from '../yaml/skins.yaml?raw'
import { parseSkinsConfig } from '@/lib/character/parseSkinsConfig'
import type { CharacterSkin } from '@/types/character/characterSkin'

export const defaultSkinsConfig = parseSkinsConfig(skinsYaml)

export const defaultSkinsById: Record<string, CharacterSkin> = Object.fromEntries(
  defaultSkinsConfig.skins.map((skin) => [skin.id, skin]),
)