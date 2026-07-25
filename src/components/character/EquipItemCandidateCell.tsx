import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { EquippableInventoryEntry } from '@/types/character/equippableInventoryEntry'

type EquipItemCandidateCellProps = {
  entry: EquippableInventoryEntry
  selected: boolean
  onToggle: () => void
}

export function EquipItemCandidateCell({ entry, selected, onToggle }: EquipItemCandidateCellProps) {
  const borderClassName = selected
    ? 'border-amber-400'
    : itemRarityBorderClassName(entry.item.rarity)

  return (
    <ItemHoverTooltip item={entry.item}>
      <button
        type="button"
        onClick={onToggle}
        className={`relative aspect-square w-16 rounded-sm border bg-stone-950/40 p-1 transition-colors ${borderClassName}`}
        aria-pressed={selected}
        aria-label={
          entry.amount > 1 ? `${entry.item.name} x${entry.amount}` : entry.item.name
        }
      >
        <img
          src={itemIconUrl(entry.item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        <ItemTierBadge tier={entry.item.tier} />
        {entry.amount > 1 ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {entry.amount}
          </span>
        ) : null}
      </button>
    </ItemHoverTooltip>
  )
}
