import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'
import type { ConsumableResourceId } from '@/types/items/consumableResourceId'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'

export type ItemSourceMonsterDrop = {
  kind: 'monster-drop'
  monsterId: string
  monsterName: string
  dropRate: number
}

export type ItemSourceGather = {
  kind: 'gather'
  regionName: string
  placeName: string
  partId: string
  row: number
  col: number
  professionId: string
  professionName: string
}

export type ItemSourceQuestReward = {
  kind: 'quest-reward'
  questId: string
  questTitle: string
  amount: number
}

export type ItemSourceCraft = {
  kind: 'craft'
  craftId: string
  professionId: string
  professionName: string
  outputAmount: number
  craftLevel: number
}

export type ItemSource =
  | ItemSourceMonsterDrop
  | ItemSourceGather
  | ItemSourceQuestReward
  | ItemSourceCraft

export type ItemKnowledgeEntry = {
  id: string
  name: string
  itemType: 'profession' | 'quest' | 'gem' | 'enchantment' | 'consumable' | 'chest'
  icon: string
  maxStack?: number
  professionId?: string
  professionName?: string
  gatherDuration?: number
  gatherExp?: number
  gatherLevel?: number
  gemBonus?: CharacterItemStatBonus
  enchantmentBonuses?: CharacterItemStatBonus[]
  enchantmentEquipment?: EquipmentItemSubtype[]
  consumableResourceId?: ConsumableResourceId
  consumableRestoreAmount?: number
  sources: ItemSource[]
  searchText: string
}
