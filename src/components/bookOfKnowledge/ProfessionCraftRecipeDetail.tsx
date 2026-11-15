import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { formatBookOfKnowledgeDuration } from '@/lib/bookOfKnowledge/formatBookOfKnowledgeDuration'
import type {
  ProfessionCraftRecipeRef,
  ProfessionKnowledgeEntry,
} from '@/types/bookOfKnowledge/professionKnowledge'

type ProfessionCraftRecipeDetailProps = {
  profession: ProfessionKnowledgeEntry
  recipe: ProfessionCraftRecipeRef
}

export function ProfessionCraftRecipeDetail({ profession, recipe }: ProfessionCraftRecipeDetailProps) {
  return (
  <>
      <p className="text-stone-400">
        {profession.name} ({profession.kind}):{' '}
        <BookOfKnowledgeEntryLink tab="professions" entryId={profession.id}>
          profession overview
        </BookOfKnowledgeEntryLink>
      </p>

      <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div>
          <dt className="text-stone-500">Required level</dt>
          <dd>{recipe.level}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Duration</dt>
          <dd>{formatBookOfKnowledgeDuration(recipe.duration)}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Profession exp</dt>
          <dd>{recipe.exp}</dd>
        </div>
      </dl>

      <p className="mt-4">
        <span className="text-stone-500">Materials: </span>
        {recipe.materials.map((material, materialIndex) => (
          <span key={material.itemId}>
            {materialIndex > 0 ? ', ' : ''}
            {material.amount}×{' '}
            <BookOfKnowledgeEntryLink tab="items" entryId={material.itemId}>
              {material.itemName}
            </BookOfKnowledgeEntryLink>
          </span>
        ))}
      </p>
      <p className="mt-2">
        <span className="text-stone-500">Output: </span>
        {recipe.outputs.map((output, outputIndex) => (
          <span key={output.itemId}>
            {outputIndex > 0 ? ', ' : ''}
            {output.amount}×{' '}
            <BookOfKnowledgeEntryLink tab="items" entryId={output.itemId}>
              {output.itemName}
            </BookOfKnowledgeEntryLink>
          </span>
        ))}
      </p>
    </>
  )
}
