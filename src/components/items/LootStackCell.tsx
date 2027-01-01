import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { Item } from '@/types/items/item'

type LootStackCellProps = {
  name: string
  icon: string
  amount: number
  item?: Item
  size?: 'default' | 'compact'
}

/** Inventory-style stack cell used for loot previews. */
export function LootStackCell({
  name,
  icon,
  amount,
  item,
  size = 'default',
}: LootStackCellProps) {
  const borderClassName = itemRarityBorderClassName(getItemRarity(item))
  const sizeClassName = size === 'compact' ? 'w-10 p-0.5' : 'w-16 p-1'

  return (
    <ItemHoverTooltip item={item}>
      <div
        className={`relative aspect-square rounded-sm border bg-stone-950/40 ${sizeClassName} ${borderClassName}`}
        aria-label={amount > 1 ? `${name} x${amount}` : name}
      >
        <img
          src={itemIconUrl(icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        {item?.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
        {amount > 1 ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {amount}
          </span>
        ) : null}
      </div>
    </ItemHoverTooltip>
  )
}
