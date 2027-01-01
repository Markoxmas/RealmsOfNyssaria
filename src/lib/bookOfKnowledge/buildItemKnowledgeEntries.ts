import { buildItemSourcesIndex } from '@/lib/bookOfKnowledge/buildItemSourcesIndex'
import { isGatherProfessionItem } from '@/lib/items/isGatherProfessionItem'
import type { ItemKnowledgeEntry } from '@/types/bookOfKnowledge/itemKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { Item } from '@/types/items/item'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type BuildItemKnowledgeEntriesArgs = {
  items: Item[]
  itemsById: Record<string, Item>
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  monsters: Monster[]
  quests: Quest[]
  professions: Profession[]
  craftsById: Record<string, Craft>
  dungeonsById: Record<string, Dungeon>
}

function buildSearchText(entry: Omit<ItemKnowledgeEntry, 'searchText'>): string {
  const sourceBits = entry.sources.map((source) => {
    switch (source.kind) {
      case 'monster-drop':
        return `${source.monsterName} drop`
      case 'gather':
        return `${source.regionName} ${source.placeName} ${source.professionName}`
      case 'quest-reward':
        return source.questTitle
      case 'craft':
        return `${source.professionName} ${source.craftId}`
    }
  })

  return [entry.name, entry.id, entry.itemType, entry.professionId ?? '', ...sourceBits].join('\n')
}

export function buildItemKnowledgeEntries(args: BuildItemKnowledgeEntriesArgs): ItemKnowledgeEntry[] {
  const sourcesIndex = buildItemSourcesIndex({
    mapConfig: args.mapConfig,
    tilesByPartId: args.tilesByPartId,
    monsters: args.monsters,
    quests: args.quests,
    professions: args.professions,
    craftsById: args.craftsById,
    itemsById: args.itemsById,
  })

  return args.items
    .filter((item) => item.type !== 'equipment')
    .map((item) => {
      const sources = sourcesIndex[item.id] ?? []
      const base = {
        id: item.id,
        name: item.name,
        itemType: item.type,
        icon: item.icon,
        maxStack: item.maxStack,
        sources,
      } satisfies Omit<ItemKnowledgeEntry, 'searchText' | 'professionId' | 'gatherDuration' | 'gatherExp' | 'gatherLevel'>

      let entry: Omit<ItemKnowledgeEntry, 'searchText'>

      const professionName =
        item.type === 'profession'
          ? args.professions.find((profession) => profession.id === item.subtype)?.name
          : undefined

      if (item.type === 'profession' && isGatherProfessionItem(item)) {
        entry = {
          ...base,
          itemType: 'profession',
          professionId: item.subtype,
          professionName,
          gatherDuration: item.duration,
          gatherExp: item.exp,
          gatherLevel: item.level,
        }
      } else if (item.type === 'gem') {
        entry = {
          ...base,
          itemType: 'gem',
          gemBonus: item.bonus,
        }
      } else if (item.type === 'enchantment') {
        entry = {
          ...base,
          itemType: 'enchantment',
          enchantmentBonuses: item.bonuses,
          enchantmentEquipment: item.equipment,
        }
      } else if (item.type === 'consumable') {
        entry = {
          ...base,
          itemType: 'consumable',
          consumableResourceId: item.resourceId,
          consumableRestoreAmount: item.restoreAmount,
        }
      } else if (item.type === 'chest') {
        entry = {
          ...base,
          itemType: 'chest',
        }
      } else {
        entry = {
          ...base,
          itemType: item.type === 'quest' ? 'quest' : 'profession',
          professionId: item.type === 'profession' ? item.subtype : undefined,
          professionName,
        }
      }

      return {
        ...entry,
        searchText: buildSearchText(entry),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}
