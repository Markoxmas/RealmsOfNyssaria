import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventorySlotCellProps = {
  index: number
  slot: InventorySlot
  onDoubleClickFilledSlot?: (inventorySlotIndex: number) => void
}

export function InventorySlotCell({
  index,
  slot,
  onDoubleClickFilledSlot,
}: InventorySlotCellProps) {
  if (slot === null) {
    return (
      <div
        className="aspect-square rounded-sm border border-stone-700/70 bg-stone-950/40"
        aria-label={`Inventory slot ${index + 1}, empty`}
      />
    )
  }

  const item = slot.item
  const borderClassName = itemRarityBorderClassName(getItemRarity(item))
  const maxStack = getItemMaxStack(item)
  // Stackable items always show a count so single quest/profession stacks stay visible.
  const showAmount = maxStack > 1 || slot.amount > 1

  const supportsDoubleClick =
    onDoubleClickFilledSlot !== undefined &&
    (item.type === 'equipment' || item.type === 'chest')

  function handleDoubleClick() {
    if (!supportsDoubleClick) {
      return
    }
    onDoubleClickFilledSlot(index)
  }

  return (
    <ItemHoverTooltip item={item} className="aspect-square">
      <div
        className={`relative size-full rounded-sm border bg-stone-950/40 p-1 ${borderClassName}${
          supportsDoubleClick ? ' cursor-pointer' : ''
        }`}
        aria-label={`Inventory slot ${index + 1}, ${item.name} x${slot.amount}`}
        onDoubleClick={supportsDoubleClick ? handleDoubleClick : undefined}
      >
        <img
          src={itemIconUrl(item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />

        {item.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}

        {showAmount ? (
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {slot.amount}
          </span>
        ) : null}
      </div>
    </ItemHoverTooltip>
  )
}