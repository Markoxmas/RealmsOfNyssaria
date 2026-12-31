import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import { isPetAbilityType } from '@/lib/pets/isPetAbilityType'
import { petMaxAbilities } from '@/types/pets/petLoadoutSlotCount'
import type { PetAbility } from '@/types/pets/petAbility'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'
import type { PetCollectAbility } from '@/types/pets/petCollectAbility'

function isStatBonus(value: unknown): value is { stat: string; value: number } {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const bonus = value as Record<string, unknown>
  return (
    isCharacterBonusStatId(bonus.stat) &&
    typeof bonus.value === 'number' &&
    Number.isFinite(bonus.value)
  )
}

function isRatingBonus(value: unknown): value is { stat: string; value: number } {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const bonus = value as Record<string, unknown>
  return (
    isCharacterRatingStatId(bonus.stat) &&
    typeof bonus.value === 'number' &&
    Number.isFinite(bonus.value)
  )
}

function isBuffAbility(value: unknown): value is PetBuffAbility {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const ability = value as Record<string, unknown>
  const bonuses = ability.bonuses
  const ratings = ability.ratings

  if (
    ability.type !== 'buff' ||
    typeof ability.id !== 'string' ||
    ability.id.length === 0 ||
    typeof ability.name !== 'string' ||
    ability.name.length === 0 ||
    typeof ability.description !== 'string' ||
    ability.description.length === 0 ||
    typeof ability.icon !== 'string' ||
    ability.icon.length === 0
  ) {
    return false
  }

  if (bonuses !== undefined && (!Array.isArray(bonuses) || !bonuses.every(isStatBonus))) {
    return false
  }

  if (ratings !== undefined && (!Array.isArray(ratings) || !ratings.every(isRatingBonus))) {
    return false
  }

  const hasBonus = Array.isArray(bonuses) && bonuses.length > 0
  const hasRating = Array.isArray(ratings) && ratings.length > 0
  return hasBonus || hasRating
}

function isCollectAbility(value: unknown): value is PetCollectAbility {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const ability = value as Record<string, unknown>

  return (
    ability.type === 'collect' &&
    typeof ability.id === 'string' &&
    ability.id.length > 0 &&
    typeof ability.name === 'string' &&
    ability.name.length > 0 &&
    typeof ability.description === 'string' &&
    ability.description.length > 0
  )
}

export function isPetAbility(value: unknown): value is PetAbility {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const ability = value as Record<string, unknown>
  if (!isPetAbilityType(ability.type)) {
    return false
  }

  if (ability.type === 'buff') {
    return isBuffAbility(value)
  }

  return isCollectAbility(value)
}

export function parsePetAbilities(raw: unknown, petId: string): PetAbility[] {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > petMaxAbilities) {
    throw new Error(`Pet "${petId}" abilities must be a non-empty array of at most ${petMaxAbilities} entries.`)
  }

  if (!raw.every(isPetAbility)) {
    throw new Error(`Pet "${petId}" has invalid abilities.`)
  }

  const ids = raw.map((ability) => ability.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error(`Pet "${petId}" ability ids must be unique.`)
  }

  return raw
}