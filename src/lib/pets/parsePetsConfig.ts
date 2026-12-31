import { parse } from 'yaml'
import { parsePetAbilities } from '@/lib/pets/parsePetAbility'
import type { Pet } from '@/types/pets/pet'
import type { PetsConfig } from '@/types/pets/petsConfig'

type RawPetsConfig = {
  pets?: unknown
}

function parsePet(value: unknown): Pet {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Each pet must be an object.')
  }

  const pet = value as Record<string, unknown>

  if (
    typeof pet.id !== 'string' ||
    pet.id.length === 0 ||
    typeof pet.name !== 'string' ||
    pet.name.length === 0 ||
    typeof pet.icon !== 'string' ||
    pet.icon.length === 0 ||
    typeof pet.description !== 'string' ||
    pet.description.length === 0
  ) {
    throw new Error('Pet entries require id, name, icon, description, and abilities.')
  }

  return {
    id: pet.id,
    name: pet.name,
    icon: pet.icon,
    description: pet.description,
    abilities: parsePetAbilities(pet.abilities, pet.id),
  }
}

export function parsePetsConfig(yamlText: string): PetsConfig {
  const raw = parse(yamlText) as RawPetsConfig

  if (!Array.isArray(raw.pets) || raw.pets.length === 0) {
    throw new Error('Pets config "pets" must be a non-empty array.')
  }

  const pets = raw.pets.map((entry) => parsePet(entry))

  const ids = pets.map((pet) => pet.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Pets config pet ids must be unique.')
  }

  return {
    pets,
  }
}