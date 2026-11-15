import type { ProfessionKind } from '@/types/professions/professionKind'

export type ProfessionGatherItemRef = {
  itemId: string
  itemName: string
}

export type ProfessionCraftRecipeRef = {
  craftId: string
  level: number
  duration: number
  exp: number
  materials: { itemId: string; itemName: string; amount: number }[]
  outputs: { itemId: string; itemName: string; amount: number }[]
}

export type ProfessionKnowledgeEntry = {
  id: string
  name: string
  kind: ProfessionKind
  maxLevel: number
  baseExp: number
  expConst: number
  gatherItems: ProfessionGatherItemRef[]
  craftRecipes: ProfessionCraftRecipeRef[]
  searchText: string
}
