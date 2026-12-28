import { parse } from 'yaml'
import { isCharacterAttributeId } from '@/lib/character/isCharacterAttributeId'
import type { ClassesConfig } from '@/types/character/classesConfig'
import type { GameClass } from '@/types/character/gameClass'

type RawClassesConfig = {
  defaultClassId?: unknown
  classes?: unknown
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
    !isCharacterAttributeId(record.primaryAttribute)
  ) {
    return null
  }

  return {
    id: record.id,
    name: record.name,
    description: record.description,
    primaryAttribute: record.primaryAttribute,
  }
}

export function parseClassesConfig(yamlText: string): ClassesConfig {
  const raw = parse(yamlText) as RawClassesConfig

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