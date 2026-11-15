import type { CharacterClassId } from '@/types/character/characterClassId'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'
import type { ItemRarity } from '@/types/items/itemRarity'
import type { ItemSourceMonsterDrop, ItemSourceQuestReward } from '@/types/bookOfKnowledge/itemKnowledge'

export type EquipmentSource = ItemSourceMonsterDrop | ItemSourceQuestReward

export type EquipmentKnowledgeEntry = {
  id: string
  name: string
  icon: string
  subtype: EquipmentItemSubtype
  rarity: ItemRarity
  tier: number
  classId?: CharacterClassId
  requiredLevel?: number
  str?: number
  sta?: number
  int?: number
  dex?: number
  sources: EquipmentSource[]
  searchText: string
}
