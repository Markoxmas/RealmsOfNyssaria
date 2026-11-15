import type {
  ProfessionCraftRecipeRef,
  ProfessionKnowledgeEntry,
} from '@/types/bookOfKnowledge/professionKnowledge'

export type ProfessionKnowledgeSelection =
  | { kind: 'profession'; entry: ProfessionKnowledgeEntry }
  | { kind: 'recipe'; entry: ProfessionKnowledgeEntry; recipe: ProfessionCraftRecipeRef }

export function findProfessionKnowledgeByEntryId(
  entryId: string,
  entries: ProfessionKnowledgeEntry[],
): ProfessionKnowledgeSelection | undefined {
  const profession = entries.find((candidate) => candidate.id === entryId)
  if (profession) {
    return { kind: 'profession', entry: profession }
  }

  for (const candidate of entries) {
    const recipe = candidate.craftRecipes.find((item) => item.craftId === entryId)
    if (recipe) {
      return { kind: 'recipe', entry: candidate, recipe }
    }
  }

  return undefined
}
