import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { EquipmentTooltipEquipCompareContext } from '@/types/items/equipmentTooltipContext'
import type { Item } from '@/types/items/item'

type EquipItemCandidateCellProps = {
  item: Item
  amount: number
  selected: boolean
  onToggle: () => void
  overlayLabel?: string
  equipCompare?: EquipmentTooltipEquipCompareContext
}

export function EquipItemCandidateCell({
  item,
  amount,
  selected,
  onToggle,
  overlayLabel,
  equipCompare,
}: EquipItemCandidateCellProps) {
  const borderClassName = selected
    ? 'border-amber-400'
    : itemRarityBorderClassName(getItemRarity(item))
  const showStackCount = amount > 1

  return (
    <ItemHoverTooltip item={item} equipCompare={equipCompare}>
      <button
        type="button"
        onClick={onToggle}
        className={`relative aspect-square w-16 rounded-sm border bg-stone-950/40 p-1 transition-colors ${borderClassName}`}
        aria-pressed={selected}
        aria-label={
          overlayLabel
            ? `${item.name}, ${overlayLabel}`
            : showStackCount
              ? `${item.name} x${amount}`
              : item.name
        }
      >
        <img
          src={itemIconUrl(item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        {item.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
        {overlayLabel ? (
          <span className="absolute inset-x-0 bottom-0 bg-stone-950/85 px-0.5 py-0.5 text-center text-[9px] leading-tight text-amber-100">
            {overlayLabel}
          </span>
        ) : showStackCount ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {amount}
          </span>
        ) : null}
      </button>
    </ItemHoverTooltip>
  )
}