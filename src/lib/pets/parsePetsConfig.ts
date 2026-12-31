import { parse } from 'yaml'
import { isPetAbilityType } from '@/lib/pets/isPetAbilityType'
import type { Pet } from '@/types/pets/pet'
import type { PetsConfig } from '@/types/pets/petsConfig'

type RawPetsConfig = {
  pets?: unknown
}

function isPet(value: unknown): value is Pet {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const pet = value as Record<string, unknown>

  return (
    typeof pet.id === 'string' &&
    pet.id.length > 0 &&
    typeof pet.name === 'string' &&
    pet.name.length > 0 &&
    typeof pet.icon === 'string' &&
    pet.icon.length > 0 &&
    isPetAbilityType(pet.ability) &&
    typeof pet.description === 'string' &&
    pet.description.length > 0
  )
}

export function parsePetsConfig(yamlText: string): PetsConfig {
  const raw = parse(yamlText) as RawPetsConfig

  if (!Array.isArray(raw.pets) || !raw.pets.every(isPet)) {
    throw new Error('Pets config "pets" must be an array of pets.')
  }

  const ids = raw.pets.map((pet) => pet.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Pets config pet ids must be unique.')
  }

  return {
    pets: raw.pets,
  }
}