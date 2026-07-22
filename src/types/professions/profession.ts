import type { ProfessionGatherItemRef } from '@/types/professions/professionGatherItemRef'

export type Profession = {
  id: string
  name: string
  items: ProfessionGatherItemRef[]
}
