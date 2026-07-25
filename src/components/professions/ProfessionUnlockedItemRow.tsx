import { formatDurationMs } from '@/lib/professions/formatDurationMs'
import type { ProfessionGatherItem } from '@/types/professions/professionGatherItem'

type ProfessionUnlockedItemRowProps = {
  item: ProfessionGatherItem
}

/** Unlocked gather item summary with a white border. */
export function ProfessionUnlockedItemRow({ item }: ProfessionUnlockedItemRowProps) {
  return (
    <div className="rounded-sm border border-stone-100 bg-stone-950/20 px-3 py-2">
      <p className="text-sm text-stone-100">
        {item.name}
        <span className="ml-2 text-stone-400">
          ({formatDurationMs(item.duration)}, +{item.exp} exp)
        </span>
      </p>
    </div>
  )
}
