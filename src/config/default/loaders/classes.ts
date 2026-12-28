import classesYaml from '../yaml/classes.yaml?raw'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'
import type { GameClass } from '@/types/character/gameClass'
import type { GameSubclass } from '@/types/character/gameSubclass'

export const defaultClassesConfig = parseClassesConfig(classesYaml)

export const defaultClassesById: Record<string, GameClass> = Object.fromEntries(
  defaultClassesConfig.classes.map((gameClass) => [gameClass.id, gameClass]),
)

export const defaultCharacterClassIds: ReadonlySet<string> = new Set(
  defaultClassesConfig.classes.map((gameClass) => gameClass.id),
)

export const defaultCharacterClassId = defaultClassesConfig.defaultClassId

export const defaultSubclassesById: Record<string, GameSubclass> = Object.fromEntries(
  defaultClassesConfig.classes.flatMap((gameClass) =>
    gameClass.subclasses.map((subclass) => [subclass.id, subclass]),
  ),
)

export const defaultCharacterSubclassIds: ReadonlySet<string> = new Set(
  Object.keys(defaultSubclassesById),
)

export const defaultSubclassClassIdBySubclassId: Record<string, string> = Object.fromEntries(
  defaultClassesConfig.classes.flatMap((gameClass) =>
    gameClass.subclasses.map((subclass) => [subclass.id, gameClass.id]),
  ),
)

export const defaultSubclassKeys: ReadonlySet<string> = new Set(
  defaultClassesConfig.classes.flatMap((gameClass) =>
    gameClass.subclasses.map((subclass) => `${gameClass.id}:${subclass.id}`),
  ),
)
