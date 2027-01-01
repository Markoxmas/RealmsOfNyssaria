import type { BossRespawnInterval } from '@/types/bosses/bossRespawnInterval'

export type MonsterMapLocation = {
  regionId: string
  regionName: string
  placeName: string
  partId: string
  row: number
  col: number
  kind: 'battle' | 'boss' | 'dungeon'
  dungeonName?: string
}

export type MonsterKnowledgeDrop = {
  itemId: string
  itemName: string
  dropRate: number
  itemTab: 'items' | 'equipment'
}

export type MonsterKnowledgeEntry = {
  id: string
  name: string
  level: number
  hp: number
  atk: number
  lowAtk: number
  highAtk: number
  lowGold: number
  highGold: number
  exp: number
  respawnInterval?: BossRespawnInterval
  drops: MonsterKnowledgeDrop[]
  locations: MonsterMapLocation[]
  searchText: string
}
