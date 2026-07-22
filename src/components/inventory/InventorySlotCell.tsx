import { defaultItemsById } from '@/config/default/items'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

type InventorySlotCellProps = {
  index: number
  slot: InventorySlot
}

export function InventorySlotCell({ index, slot }: InventorySlotCellProps) {
  if (slot === null) {
    return (
      <div
        className="aspect-square rounded-sm border border-stone-700/70 bg-stone-950/40"
        aria-label={`Inventory slot ${index + 1}, empty`}
      />
    )
  }

  const item = defaultItemsById[slot.itemId]
  const name = item?.name ?? slot.itemId
  const icon = item?.icon

  return (
    <div
      className="relative aspect-square rounded-sm border border-stone-700/70 bg-stone-950/40 p-1"
      aria-label={`Inventory slot ${index + 1}, ${name} x${slot.amount}`}
    >
      {icon ? (
        <img src={itemIconUrl(icon)} alt="" className="size-full object-contain" draggable={false} />
      ) : (
        <span className="flex size-full items-center justify-center px-0.5 text-center text-[10px] leading-tight text-stone-400">
          {name}
        </span>
      )}

      {slot.amount > 1 ? (
        <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
          {slot.amount}
        </span>
      ) : null}
    </div>
  )
}
