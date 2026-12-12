import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { Item } from '@/types/items/item'

type UpgradeMaterialCandidateCellProps = {
  item: Item
  amount: number
  selected: boolean
  onToggle: () => void
}

export function UpgradeMaterialCandidateCell({
  item,
  amount,
  selected,
  onToggle,
}: UpgradeMaterialCandidateCellProps) {
  const borderClassName = selected
    ? 'border-amber-400'
    : 'border-stone-600/80'

  return (
    <ItemHoverTooltip item={item}>
      <button
        type="button"
        onClick={onToggle}
        className={`relative aspect-square w-16 rounded-sm border bg-stone-950/40 p-1 transition-colors ${borderClassName}`}
        aria-pressed={selected}
        aria-label={amount > 1 ? `${item.name} x${amount}` : item.name}
      >
        <img
          src={itemIconUrl(item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        {amount > 1 ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {amount}
          </span>
        ) : null}
      </button>
    </ItemHoverTooltip>
  )
}