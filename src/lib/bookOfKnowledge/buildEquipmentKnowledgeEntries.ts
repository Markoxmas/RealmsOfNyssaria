import { buildItemSourcesIndex } from '@/lib/bookOfKnowledge/buildItemSourcesIndex'
import type { EquipmentKnowledgeEntry, EquipmentSource } from '@/types/bookOfKnowledge/equipmentKnowledge'
import type { ItemSource } from '@/types/bookOfKnowledge/itemKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { Item } from '@/types/items/item'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type BuildEquipmentKnowledgeEntriesArgs = {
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

function toEquipmentSource(source: ItemSource): EquipmentSource | undefined {
  if (source.kind === 'monster-drop' || source.kind === 'quest-reward') {
    return source
  }

  return undefined
}

function buildSearchText(entry: Omit<EquipmentKnowledgeEntry, 'searchText'>): string {
  const statParts = [
    entry.subtype,
    entry.rarity,
    entry.classId ?? '',
    entry.requiredLevel !== undefined ? String(entry.requiredLevel) : '',
    ...entry.sources.map((s) =>
      s.kind === 'monster-drop' ? `${s.monsterName} ${s.dropRate}` : s.questTitle,
    ),
  ]

  return [entry.name, entry.id, ...statParts].join('\n')
}

export function buildEquipmentKnowledgeEntries(
  args: BuildEquipmentKnowledgeEntriesArgs,
): EquipmentKnowledgeEntry[] {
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
    .filter((item): item is Extract<Item, { type: 'equipment' }> => item.type === 'equipment')
    .map((item) => {
      const sources = (sourcesIndex[item.id] ?? []).flatMap((source) => {
        const mapped = toEquipmentSource(source)
        return mapped ? [mapped] : []
      })

      const withoutSearch: Omit<EquipmentKnowledgeEntry, 'searchText'> = {
        id: item.id,
        name: item.name,
        icon: item.icon,
        subtype: item.subtype,
        rarity: item.rarity,
        tier: item.tier,
        classId: item.classId,
        requiredLevel: item.requiredLevel,
        str: item.str,
        sta: item.sta,
        int: item.int,
        dex: item.dex,
        sources,
      }

      return {
        ...withoutSearch,
        searchText: buildSearchText(withoutSearch),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}
