import { GoldIcon } from '@/components/inventory/GoldIcon'
import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { Item } from '@/types/items/item'
import type { ShopSlotStock } from '@/types/shops/shopSlotStock'

type ShopSlotCellProps = {
  index: number
  stock: ShopSlotStock
  item: Item | undefined
  goldCost: number | undefined
  amount: number | undefined
  playerGold: number
  selected: boolean
  onSelect: () => void
}

export function ShopSlotCell({
  index,
  stock,
  item,
  goldCost,
  amount,
  playerGold,
  selected,
  onSelect,
}: ShopSlotCellProps) {
  if (stock.bought || !item) {
    return (
      <div className="flex flex-col gap-1">
        <div
          className="flex aspect-square items-center justify-center rounded-sm border border-stone-700/70 bg-stone-950/40 px-1 text-center text-xs text-stone-500"
          aria-label={`Shop slot ${index + 1}, sold`}
        >
          Sold
        </div>
        <p className="h-5 text-center text-xs text-stone-600" aria-hidden="true">
          &nbsp;
        </p>
      </div>
    )
  }

  const borderClassName = itemRarityBorderClassName(getItemRarity(item))
  const canAfford = goldCost !== undefined && playerGold >= goldCost
  const costClassName = canAfford ? 'text-stone-100' : 'text-red-400'

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={onSelect}
        className={`rounded-sm text-left ${selected ? 'ring-2 ring-amber-400' : ''}`}
        aria-pressed={selected}
        aria-label={`Shop slot ${index + 1}, ${item.name}${amount !== undefined ? ` x${amount}` : ''}${goldCost !== undefined ? `, ${goldCost} gold` : ''}`}
      >
        <ItemHoverTooltip item={item} className="aspect-square">
          <div
            className={`relative size-full rounded-sm border bg-stone-950/40 p-1 ${borderClassName}`}
          >
            <img
              src={itemIconUrl(item.icon)}
              alt=""
              className="size-full object-contain"
              draggable={false}
            />
            {item.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
            {amount !== undefined && amount > 1 ? (
              <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
                {amount}
              </span>
            ) : null}
          </div>
        </ItemHoverTooltip>
      </button>
      {goldCost !== undefined ? (
        <p
          className={`flex h-5 items-center justify-center gap-1 text-xs tabular-nums ${costClassName}`}
        >
          <span>{goldCost}</span>
          <GoldIcon />
        </p>
      ) : (
        <p className="h-5" aria-hidden="true">
          &nbsp;
        </p>
      )}
    </div>
  )
}
