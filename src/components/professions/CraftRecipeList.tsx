import { CraftRecipeCard } from '@/components/professions/CraftRecipeCard'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import type { Profession } from '@/types/professions/profession'

type CraftRecipeListProps = {
  profession: Profession
  professionLevel: number
}

export function CraftRecipeList({ profession, professionLevel }: CraftRecipeListProps) {
  const crafts = profession.items.flatMap((craftId) => {
    const craft = defaultCraftsById[craftId]
    return craft ? [craft] : []
  })

  if (crafts.length === 0) {
    return <p className="text-sm text-stone-500">No recipes registered yet.</p>
  }

  return (
    <ul className="flex flex-col gap-3">
      {crafts.map((craft) => (
        <li key={craft.id}>
          <CraftRecipeCard
            professionId={profession.id}
            professionName={profession.name}
            craft={craft}
            professionLevel={professionLevel}
          />
        </li>
      ))}
    </ul>
  )
}
