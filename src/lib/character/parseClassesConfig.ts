import { parse } from 'yaml'
import { isCharacterAttributeId } from '@/lib/character/isCharacterAttributeId'
import { isHexColor } from '@/lib/character/isHexColor'
import { parseGameClassLevelUp } from '@/lib/character/parseGameClassLevelUp'
import { parseGameClassStarting } from '@/lib/character/parseGameClassStarting'
import type { ClassesConfig } from '@/types/character/classesConfig'
import type { GameClass } from '@/types/character/gameClass'
import type { GameClassCombatResource } from '@/types/character/gameClassCombatResource'
import type { GameSubclass } from '@/types/character/gameSubclass'

type RawClassesConfig = {
  defaultClassId?: unknown
  classes?: unknown
}

function parseGameSubclass(value: unknown): GameSubclass | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.trim() === '' ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.description !== 'string'
  ) {
    return null
  }

  return {
    id: record.id,
    name: record.name,
    description: record.description,
  }
}

function parseGameClassCombatResource(value: unknown): GameClassCombatResource | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.trim() === '' ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    !isHexColor(record.barColor) ||
    typeof record.baseMax !== 'number' ||
    !Number.isFinite(record.baseMax) ||
    record.baseMax <= 0
  ) {
    return null
  }

  return {
    id: record.id,
    name: record.name,
    barColor: record.barColor,
    baseMax: record.baseMax,
  }
}

function parseGameClass(value: unknown): GameClass | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    record.id.trim() === '' ||
    typeof record.name !== 'string' ||
    record.name.length === 0 ||
    typeof record.description !== 'string' ||
    typeof record.image !== 'string' ||
    record.image.length === 0 ||
    !isCharacterAttributeId(record.primaryAttribute) ||
    !Array.isArray(record.subclasses) ||
    record.subclasses.length === 0
  ) {
    return null
  }

  const combatResource = parseGameClassCombatResource(record.combatResource)
  if (!combatResource) {
    return null
  }

  const starting = parseGameClassStarting(record.starting)
  if (!starting) {
    return null
  }

  const levelUp = parseGameClassLevelUp(record.levelUp)
  if (!levelUp) {
    return null
  }

  const subclasses: GameSubclass[] = []
  for (const entry of record.subclasses) {
    const subclass = parseGameSubclass(entry)
    if (!subclass) {
      return null
    }
    subclasses.push(subclass)
  }

  const subclassIds = subclasses.map((subclass) => subclass.id)
  if (new Set(subclassIds).size !== subclassIds.length) {
    return null
  }

  return {
    id: record.id,
    name: record.name,
    description: record.description,
    image: record.image,
    primaryAttribute: record.primaryAttribute,
    combatResource,
    starting,
    levelUp,
    subclasses,
  }
}

export function parseClassesConfig(yamlText: string): ClassesConfig {
  const raw = parse(yamlText, { merge: true }) as RawClassesConfig

  if (typeof raw.defaultClassId !== 'string' || raw.defaultClassId.trim() === '') {
    throw new Error('Classes config "defaultClassId" must be a non-empty string.')
  }

  if (!Array.isArray(raw.classes) || raw.classes.length === 0) {
    throw new Error('Classes config "classes" must be a non-empty array.')
  }

  const classes: GameClass[] = []
  for (let index = 0; index < raw.classes.length; index += 1) {
    const parsed = parseGameClass(raw.classes[index])
    if (!parsed) {
      throw new Error(`Classes config entry at index ${index} is invalid.`)
    }
    classes.push(parsed)
  }

  const ids = classes.map((entry) => entry.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Classes config class ids must be unique.')
  }

  const subclassIds = classes.flatMap((entry) => entry.subclasses.map((subclass) => subclass.id))
  if (new Set(subclassIds).size !== subclassIds.length) {
    throw new Error('Classes config subclass ids must be unique.')
  }

  if (!ids.includes(raw.defaultClassId)) {
    throw new Error(
      `Classes config defaultClassId "${raw.defaultClassId}" is not defined in classes.`,
    )
  }

  return {
    defaultClassId: raw.defaultClassId,
    classes,
  }
}
