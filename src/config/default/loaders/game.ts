import gameYaml from '../yaml/game.yaml?raw'
import { parseGameConfig } from '@/lib/game/parseGameConfig'

export const defaultGameConfig = parseGameConfig(gameYaml)