type InventorySlotCellProps = {
  index: number
}

export function InventorySlotCell({ index }: InventorySlotCellProps) {
  return (
    <div
      className="aspect-square rounded-sm border border-stone-700/70 bg-stone-950/40"
      aria-label={`Inventory slot ${index + 1}`}
    />
  )
}
