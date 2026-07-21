import type { CollectableItem } from '@/types/professions/collectableItem'
import type { Profession } from '@/types/professions/profession'

export type ProfessionCollectableGroup = {
  profession: Profession
  items: CollectableItem[]
}
