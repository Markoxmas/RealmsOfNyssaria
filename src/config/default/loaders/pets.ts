import petsYaml from '../yaml/pets.yaml?raw'
import { parsePetsConfig } from '@/lib/pets/parsePetsConfig'
import type { Pet } from '@/types/pets/pet'

export const defaultPetsConfig = parsePetsConfig(petsYaml)

export const defaultPetsById: Record<string, Pet> = Object.fromEntries(
  defaultPetsConfig.pets.map((pet) => [pet.id, pet]),
)