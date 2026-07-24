import professionsYaml from './professions.yaml?raw'
import { defaultItemsById } from './items'
import { parseProfessionsConfig } from '@/lib/professions/parseProfessionsConfig'
import type { Profession } from '@/types/professions/profession'

export const defaultProfessionsConfig = parseProfessionsConfig(professionsYaml, defaultItemsById)

export const defaultProfessionsById: Record<string, Profession> = Object.fromEntries(
  defaultProfessionsConfig.professions.map((profession) => [profession.id, profession]),
)
