import type { Profession } from '@/types/professions/profession'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

export type ProfessionGatherGroup = {
  profession: Profession
  items: ProfessionGatherItem[]
}
