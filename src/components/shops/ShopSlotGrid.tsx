import { ShopSlotCell } from '@/components/shops/ShopSlotCell'
import { defaultItemsById } from '@/config/default/loaders/items'
import type { ShopSlotStock } from '@/types/shops/shopSlotStock'

type ShopSlotGridProps = {
  columns: number
  slots: ShopSlotStock[]
  goldCosts: Array<number | undefined>
  amounts: Array<number | undefined>
  playerGold: number
  selectedSlotIndex: number | null
  onSelectSlot: (slotIndex: number) => void
}

export function ShopSlotGrid({
  columns,
  slots,
  goldCosts,
  amounts,
  playerGold,
  selectedSlotIndex,
  onSelectSlot,
}: ShopSlotGridProps) {
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {slots.map((stock, index) => (
        <ShopSlotCell
          key={`${index}-${stock.itemId}-${stock.bought ? 'sold' : 'stock'}`}
          index={index}
          stock={stock}
          item={defaultItemsById[stock.itemId]}
          goldCost={goldCosts[index]}
          amount={amounts[index]}
          playerGold={playerGold}
          selected={selectedSlotIndex === index}
          onSelect={() => {
            onSelectSlot(index)
          }}
        />
      ))}
    </div>
  )
}
