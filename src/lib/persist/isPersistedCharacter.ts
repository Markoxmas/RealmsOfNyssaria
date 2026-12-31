import { equipmentSlotIds } from '@/lib/character/equipmentSlotIds'
import { isPersistedItem } from '@/lib/persist/isPersistedItem'
import type { Character } from '@/types/character/character'
import type { CharacterClassId } from '@/types/character/characterClassId'

function isCharacterClassId(value: unknown): value is CharacterClassId {
  return value === 'warrior' || value === 'mage' || value === 'ranger'
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isEquipmentSlotValue(value: unknown): boolean {
  if (value === null) {
    return true
  }

  if (typeof value !== 'object' || value === null) {
    return false
  }

  const slot = value as Record<string, unknown>
  return isPersistedItem(slot.item)
}

function isPersistedMapLocation(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const location = value as Record<string, unknown>
  return (
    typeof location.partId === 'string' &&
    location.partId.length > 0 &&
    typeof location.row === 'number' &&
    Number.isInteger(location.row) &&
    typeof location.col === 'number' &&
    Number.isInteger(location.col)
  )
}

/** Structural validation for a serialized character (equipment items validated loosely). */
export function isPersistedCharacter(value: unknown): value is Character {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const character = value as Record<string, unknown>

  if (
    typeof character.name !== 'string' ||
    !isCharacterClassId(character.classId) ||
    (character.subclassId !== null && typeof character.subclassId !== 'string') ||
    !Number.isInteger(character.level) ||
    (character.level as number) < 1 ||
    !Number.isInteger(character.exp) ||
    (character.exp as number) < 0
  ) {
    return false
  }

  const numericKeys = [
    'baseExp',
    'expConst',
    'str',
    'sta',
    'int',
    'dex',
    'baseHp',
    'hpConst',
    'hp',
    'totalHp',
    'resourceConst',
    'resource',
    'totalResource',
    'baseAtk',
    'atkConst',
    'atk',
    'lowAtk',
    'highAtk',
    'baseDef',
    'defConst',
    'def',
    'baseCritRate',
    'baseCritDamage',
    'baseAtkSpeed',
    'baseAbsorb',
    'baseBloodsuck',
    'atkSpeed',
    'critRate',
    'critDamage',
    'blockRate',
    'absorb',
    'shield',
    'bloodsuck',
    'baseTravelSpeed',
    'travelSpeed',
  ] as const

  if (!numericKeys.every((key) => isFiniteNumber(character[key]))) {
    return false
  }

  if (
    (character.killExpRate !== undefined && !isFiniteNumber(character.killExpRate)) ||
    (character.killGoldRate !== undefined && !isFiniteNumber(character.killGoldRate))
  ) {
    return false
  }

  if (typeof character.equipment !== 'object' || character.equipment === null) {
    return false
  }

  const equipment = character.equipment as Record<string, unknown>
  if (!equipmentSlotIds.every((slotId) => slotId in equipment && isEquipmentSlotValue(equipment[slotId]))) {
    return false
  }

  return isPersistedMapLocation(character.mapLocation)
}