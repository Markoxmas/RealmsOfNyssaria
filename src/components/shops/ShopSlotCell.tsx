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
}

export function ShopSlotCell({ index, stock, item }: ShopSlotCellProps) {
  if (stock.bought || !item) {
    return (
      <div
        className="flex aspect-square items-center justify-center rounded-sm border border-stone-700/70 bg-stone-950/40 px-1 text-center text-xs text-stone-500"
        aria-label={`Shop slot ${index + 1}, sold`}
      >
        Sold
      </div>
    )
  }

  const borderClassName = itemRarityBorderClassName(getItemRarity(item))

  return (
    <ItemHoverTooltip item={item} className="aspect-square">
      <div
        className={`relative size-full rounded-sm border bg-stone-950/40 p-1 ${borderClassName}`}
        aria-label={`Shop slot ${index + 1}, ${item.name}`}
      >
        <img
          src={itemIconUrl(item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        {item.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
      </div>
    </ItemHoverTooltip>
  )
}
