import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { Item } from '@/types/items/item'

type LootStackCellProps = {
  name: string
  icon: string
  amount: number
  item?: Item
}

/** Inventory-style stack cell used for loot previews. */
export function LootStackCell({ name, icon, amount, item }: LootStackCellProps) {
  return (
    <ItemHoverTooltip item={item}>
      <div
        className="relative aspect-square w-16 rounded-sm border border-stone-700/70 bg-stone-950/40 p-1"
        aria-label={amount > 1 ? `${name} x${amount}` : name}
      >
        <img
          src={itemIconUrl(icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        {amount > 1 ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {amount}
          </span>
        ) : null}
      </div>
    </ItemHoverTooltip>
  )
}
