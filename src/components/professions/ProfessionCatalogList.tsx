import { ProfessionLockedItemRow } from '@/components/professions/ProfessionLockedItemRow'
import { ProfessionUnlockedItemRow } from '@/components/professions/ProfessionUnlockedItemRow'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

type ProfessionCatalogListProps = {
  items: ProfessionGatherItem[]
  professionLevel: number
}

export function ProfessionCatalogList({
  items,
  professionLevel,
}: ProfessionCatalogListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-stone-500">No items registered yet.</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => {
        const unlocked = professionLevel >= item.level

        return (
          <li key={item.id}>
            {unlocked ? (
              <ProfessionUnlockedItemRow item={item} />
            ) : (
              <ProfessionLockedItemRow level={item.level} />
            )}
          </li>
        )
      })}
    </ul>
  )
}
