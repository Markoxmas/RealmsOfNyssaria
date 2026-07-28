import { defaultItemsById } from '@/config/default/loaders/items'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { CraftStack } from '@/types/professions/craftStack'

type CraftStackCellProps = {
  stack: CraftStack
}

/** Compact item icon with bottom-right stack count for craft materials/outputs. */
export function CraftStackCell({ stack }: CraftStackCellProps) {
  const item = defaultItemsById[stack.id]
  const name = item?.name ?? stack.id
  const icon = item?.icon ?? stack.id

  return (
    <div
      className="relative aspect-square w-12 rounded-sm border border-stone-600 bg-stone-950/40 p-1"
      aria-label={`${name} x${stack.amount}`}
      title={name}
    >
      <img src={itemIconUrl(icon)} alt="" className="size-full object-contain" draggable={false} />
      <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
        {stack.amount}
      </span>
    </div>
  )
}
