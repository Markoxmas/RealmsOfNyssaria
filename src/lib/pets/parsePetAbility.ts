import { isCharacterBonusStatId } from '@/lib/character/isCharacterBonusStatId'
import { isCharacterKillRewardRateId } from '@/lib/character/isCharacterKillRewardRateId'
import { isCharacterRatingStatId } from '@/lib/character/isCharacterRatingStatId'
import { isPetAbilityType } from '@/lib/pets/isPetAbilityType'
import { parsePetCollectDrops } from '@/lib/pets/parsePetCollectDrops'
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

function isKillRewardRateBonus(value: unknown): value is { stat: string; value: number } {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const bonus = value as Record<string, unknown>
  return (
    isCharacterKillRewardRateId(bonus.stat) &&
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
  const rewardModifiers = ability.rewardModifiers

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

  if (
    rewardModifiers !== undefined &&
    (!Array.isArray(rewardModifiers) || !rewardModifiers.every(isKillRewardRateBonus))
  ) {
    return false
  }

  const hasBonus = Array.isArray(bonuses) && bonuses.length > 0
  const hasRating = Array.isArray(ratings) && ratings.length > 0
  const hasReward =
    Array.isArray(rewardModifiers) && rewardModifiers.length > 0
  return hasBonus || hasRating || hasReward
}

function isPositiveIntervalSeconds(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function parseCollectAbility(value: unknown, petId: string): PetCollectAbility {
  if (typeof value !== 'object' || value === null) {
    throw new Error(`Pet "${petId}" collect ability must be an object.`)
  }

  const ability = value as Record<string, unknown>

  if (
    ability.type !== 'collect' ||
    typeof ability.id !== 'string' ||
    ability.id.length === 0 ||
    typeof ability.name !== 'string' ||
    ability.name.length === 0 ||
    typeof ability.description !== 'string' ||
    ability.description.length === 0
  ) {
    throw new Error(`Pet "${petId}" has an invalid collect ability.`)
  }

  if (!isPositiveIntervalSeconds(ability.intervalSeconds)) {
    throw new Error(
      `Pet "${petId}" collect ability "${ability.id}" requires positive intervalSeconds.`,
    )
  }

  const drops = parsePetCollectDrops(ability.drops, String(ability.id), petId)

  return {
    id: ability.id,
    type: 'collect',
    name: ability.name,
    description: ability.description,
    intervalMs: Math.round(ability.intervalSeconds * 1000),
    drops,
  }
}

function isCollectAbility(value: unknown): value is PetCollectAbility {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const ability = value as Record<string, unknown>
  return (
    ability.type === 'collect' &&
    typeof ability.id === 'string' &&
    typeof ability.name === 'string' &&
    typeof ability.description === 'string' &&
    isPositiveIntervalSeconds(ability.intervalSeconds) &&
    Array.isArray(ability.drops)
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

  const abilities: PetAbility[] = []

  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) {
      throw new Error(`Pet "${petId}" has invalid abilities.`)
    }

    const record = entry as Record<string, unknown>
    if (!isPetAbilityType(record.type)) {
      throw new Error(`Pet "${petId}" has invalid abilities.`)
    }

    if (record.type === 'buff') {
      if (!isBuffAbility(entry)) {
        throw new Error(`Pet "${petId}" has invalid abilities.`)
      }
      abilities.push(entry)
      continue
    }

    if (!isCollectAbility(entry)) {
      throw new Error(`Pet "${petId}" has invalid abilities.`)
    }

    abilities.push(parseCollectAbility(entry, petId))
  }

  const ids = abilities.map((ability) => ability.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error(`Pet "${petId}" ability ids must be unique.`)
  }

  return abilities
}