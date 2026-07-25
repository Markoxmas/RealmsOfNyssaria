import professionsYaml from './professions.yaml?raw'
import { defaultCraftsById } from './crafting'
import { defaultItemsById } from './items'
import { parseProfessionsConfig } from '@/lib/professions/parseProfessionsConfig'
import type { Profession } from '@/types/professions/profession'

export const defaultProfessionsConfig = parseProfessionsConfig(professionsYaml, {
  itemsById: defaultItemsById,
  craftsById: defaultCraftsById,
})

export const defaultProfessionsById: Record<string, Profession> = Object.fromEntries(
  defaultProfessionsConfig.professions.map((profession) => [profession.id, profession]),
)
