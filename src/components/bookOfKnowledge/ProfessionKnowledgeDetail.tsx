import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { BookOfKnowledgeSectionHeading } from '@/components/bookOfKnowledge/BookOfKnowledgeSectionHeading'
import { formatBookOfKnowledgeDuration } from '@/lib/bookOfKnowledge/formatBookOfKnowledgeDuration'
import type { ProfessionKnowledgeEntry } from '@/types/bookOfKnowledge/professionKnowledge'

type ProfessionKnowledgeDetailProps = {
  entry: ProfessionKnowledgeEntry
}

export function professionKnowledgeListSubtitle(entry: ProfessionKnowledgeEntry): string {
  return `${entry.kind === 'gather' ? 'Gathering' : 'Crafting'} · max level ${entry.maxLevel}`
}

export function ProfessionKnowledgeDetail({ entry }: ProfessionKnowledgeDetailProps) {
  return (
    <>
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div>
          <dt className="text-stone-500">Kind</dt>
          <dd>{entry.kind}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Base exp (lvl 1→2)</dt>
          <dd>{entry.baseExp}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Exp constant</dt>
          <dd>{entry.expConst}</dd>
        </div>
      </dl>

      {entry.kind === 'gather' ? (
        <BookOfKnowledgeSectionHeading title="Gather materials">
          {entry.gatherItems.length === 0 ? (
            <p className="text-stone-500">No gather items configured.</p>
          ) : (
            <ul className="flex flex-col gap-1">
              {entry.gatherItems.map((item) => (
                <li key={item.itemId}>
                  <BookOfKnowledgeEntryLink tab="items" entryId={item.itemId}>
                    {item.itemName}
                  </BookOfKnowledgeEntryLink>
                </li>
              ))}
            </ul>
          )}
        </BookOfKnowledgeSectionHeading>
      ) : (
        <BookOfKnowledgeSectionHeading title="Recipes">
          {entry.craftRecipes.length === 0 ? (
            <p className="text-stone-500">No recipes configured.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {entry.craftRecipes.map((recipe) => (
                <li key={recipe.craftId}>
                  <BookOfKnowledgeEntryLink tab="professions" entryId={recipe.craftId}>
                    {recipe.craftId}
                  </BookOfKnowledgeEntryLink>
                  <span className="text-stone-500">
                    {' '}
                    · level {recipe.level} · {formatBookOfKnowledgeDuration(recipe.duration)} ·{' '}
                    {recipe.exp} exp
                  </span>
                </li>
              ))}
            </ul>
          )}
        </BookOfKnowledgeSectionHeading>
      )}
    </>
  )
}
