import classesYaml from '../yaml/classes.yaml?raw'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'
import type { GameClass } from '@/types/character/gameClass'

export const defaultClassesConfig = parseClassesConfig(classesYaml)

export const defaultClassesById: Record<string, GameClass> = Object.fromEntries(
  defaultClassesConfig.classes.map((gameClass) => [gameClass.id, gameClass]),
)

export const defaultCharacterClassIds: ReadonlySet<string> = new Set(
  defaultClassesConfig.classes.map((gameClass) => gameClass.id),
)

export const defaultCharacterClassId = defaultClassesConfig.defaultClassId