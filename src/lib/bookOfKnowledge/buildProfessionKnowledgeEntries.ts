import type { ProfessionKnowledgeEntry } from '@/types/bookOfKnowledge/professionKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Item } from '@/types/items/item'
import type { Profession } from '@/types/professions/profession'

type BuildProfessionKnowledgeEntriesArgs = {
  professions: Profession[]
  craftsById: Record<string, Craft>
  itemsById: Record<string, Item>
}

function itemLabel(itemId: string, itemsById: Record<string, Item>): string {
  return itemsById[itemId]?.name ?? itemId
}

function buildSearchText(entry: Omit<ProfessionKnowledgeEntry, 'searchText'>): string {
  const bits = [
    entry.name,
    entry.id,
    entry.kind,
    ...entry.gatherItems.map((g) => g.itemName),
    ...entry.craftRecipes.flatMap((c) => [
      c.craftId,
      ...c.materials.map((m) => m.itemName),
      ...c.outputs.map((o) => o.itemName),
    ]),
  ]

  return bits.join('\n')
}

export function buildProfessionKnowledgeEntries(
  args: BuildProfessionKnowledgeEntriesArgs,
): ProfessionKnowledgeEntry[] {
  return args.professions
    .map((profession) => {
      const gatherItems =
        profession.kind === 'gather'
          ? profession.items.map((itemId) => ({
              itemId,
              itemName: itemLabel(itemId, args.itemsById),
            }))
          : []

      const craftRecipes =
        profession.kind === 'craft'
          ? profession.items.flatMap((craftId) => {
              const craft = args.craftsById[craftId]
              if (!craft) {
                return []
              }

              return [
                {
                  craftId: craft.id,
                  level: craft.level,
                  duration: craft.duration,
                  exp: craft.exp,
                  materials: craft.materials.map((stack) => ({
                    itemId: stack.id,
                    itemName: itemLabel(stack.id, args.itemsById),
                    amount: stack.amount,
                  })),
                  outputs: craft.output.map((stack) => ({
                    itemId: stack.id,
                    itemName: itemLabel(stack.id, args.itemsById),
                    amount: stack.amount,
                  })),
                },
              ]
            })
          : []

      const withoutSearch: Omit<ProfessionKnowledgeEntry, 'searchText'> = {
        id: profession.id,
        name: profession.name,
        kind: profession.kind,
        maxLevel: profession.maxLevel,
        baseExp: profession.baseExp,
        expConst: profession.expConst,
        gatherItems,
        craftRecipes,
      }

      return {
        ...withoutSearch,
        searchText: buildSearchText(withoutSearch),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}
