import { BookOfKnowledgeCatalogTab } from '@/components/bookOfKnowledge/BookOfKnowledgeCatalogTab'
import { BookOfKnowledgeDetailView } from '@/components/bookOfKnowledge/BookOfKnowledgeDetailView'
import { ProfessionCraftRecipeDetail } from '@/components/bookOfKnowledge/ProfessionCraftRecipeDetail'
import {
  ProfessionKnowledgeDetail,
  professionKnowledgeListSubtitle,
} from '@/components/bookOfKnowledge/ProfessionKnowledgeDetail'
import { findProfessionKnowledgeByEntryId } from '@/lib/bookOfKnowledge/findProfessionKnowledgeByEntryId'
import type { ProfessionKnowledgeEntry } from '@/types/bookOfKnowledge/professionKnowledge'

type BookOfKnowledgeProfessionsTabProps = {
  entries: ProfessionKnowledgeEntry[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeProfessionsTab({
  entries,
  selectedEntryId,
}: BookOfKnowledgeProfessionsTabProps) {
  return (
    <BookOfKnowledgeCatalogTab
      tabId="professions"
      selectedEntryId={selectedEntryId}
      description="Gathering and crafting professions with leveling curves, materials, and recipes."
      searchLabel="Search professions"
      searchPlaceholder="Name, item, recipe, material…"
      emptyMessage="No professions match your search."
      notFoundMessage="Profession or recipe not found in the catalog."
      entries={entries}
      getListTitle={(entry) => entry.name}
      getListSubtitle={professionKnowledgeListSubtitle}
      getDetailTitle={(entry) => entry.name}
      getDetailSubtitle={professionKnowledgeListSubtitle}
      renderSelectedDetail={(entryId) => {
        const selection = findProfessionKnowledgeByEntryId(entryId, entries)
        if (!selection) {
          return null
        }

        if (selection.kind === 'recipe') {
          return (
            <BookOfKnowledgeDetailView
              title={selection.recipe.craftId}
              subtitle={`${selection.entry.name} · level ${selection.recipe.level}`}
            >
              <ProfessionCraftRecipeDetail
                profession={selection.entry}
                recipe={selection.recipe}
              />
            </BookOfKnowledgeDetailView>
          )
        }

        return null
      }}
      renderDetail={(entry) => <ProfessionKnowledgeDetail entry={entry} />}
    />
  )
}
