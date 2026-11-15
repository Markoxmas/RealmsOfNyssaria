import { buildEquipmentKnowledgeEntries } from '@/lib/bookOfKnowledge/buildEquipmentKnowledgeEntries'
import { buildItemKnowledgeEntries } from '@/lib/bookOfKnowledge/buildItemKnowledgeEntries'
import { buildMapKnowledgeRegions } from '@/lib/bookOfKnowledge/buildMapKnowledgeRegions'
import { buildMonsterKnowledgeEntries } from '@/lib/bookOfKnowledge/buildMonsterKnowledgeEntries'
import { buildProfessionKnowledgeEntries } from '@/lib/bookOfKnowledge/buildProfessionKnowledgeEntries'
import { buildQuestKnowledgeEntries } from '@/lib/bookOfKnowledge/buildQuestKnowledgeEntries'
import type { EquipmentKnowledgeEntry } from '@/types/bookOfKnowledge/equipmentKnowledge'
import type { ItemKnowledgeEntry } from '@/types/bookOfKnowledge/itemKnowledge'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'
import type { MonsterKnowledgeEntry } from '@/types/bookOfKnowledge/monsterKnowledge'
import type { ProfessionKnowledgeEntry } from '@/types/bookOfKnowledge/professionKnowledge'
import type { QuestKnowledgeEntry } from '@/types/bookOfKnowledge/questKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { Item } from '@/types/items/item'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

export type BookOfKnowledgeCatalog = {
  mapRegions: MapKnowledgeRegion[]
  monsters: MonsterKnowledgeEntry[]
  equipment: EquipmentKnowledgeEntry[]
  items: ItemKnowledgeEntry[]
  professions: ProfessionKnowledgeEntry[]
  quests: QuestKnowledgeEntry[]
}

export type BuildBookOfKnowledgeCatalogArgs = {
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  monsters: Monster[]
  monstersById: Record<string, Monster>
  dungeonsById: Record<string, Dungeon>
  professions: Profession[]
  craftsById: Record<string, Craft>
  items: Item[]
  itemsById: Record<string, Item>
  quests: Quest[]
}

export function buildBookOfKnowledgeCatalog(
  args: BuildBookOfKnowledgeCatalogArgs,
): BookOfKnowledgeCatalog {
  const shared = {
    mapConfig: args.mapConfig,
    tilesByPartId: args.tilesByPartId,
    monsters: args.monsters,
    quests: args.quests,
    professions: args.professions,
    craftsById: args.craftsById,
    itemsById: args.itemsById,
    dungeonsById: args.dungeonsById,
  }

  return {
    mapRegions: buildMapKnowledgeRegions({
      mapConfig: args.mapConfig,
      tilesByPartId: args.tilesByPartId,
      monstersById: args.monstersById,
      dungeonsById: args.dungeonsById,
      professions: args.professions,
      itemsById: args.itemsById,
      quests: args.quests,
    }),
    monsters: buildMonsterKnowledgeEntries(shared),
    equipment: buildEquipmentKnowledgeEntries({
      ...shared,
      items: args.items,
    }),
    items: buildItemKnowledgeEntries({
      ...shared,
      items: args.items,
    }),
    professions: buildProfessionKnowledgeEntries({
      professions: args.professions,
      craftsById: args.craftsById,
      itemsById: args.itemsById,
    }),
    quests: buildQuestKnowledgeEntries({
      quests: args.quests,
      itemsById: args.itemsById,
      monstersById: args.monstersById,
      craftsById: args.craftsById,
      professions: args.professions,
    }),
  }
}
