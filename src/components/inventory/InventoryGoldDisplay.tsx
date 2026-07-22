type InventoryGoldDisplayProps = {
  gold: number
}

export function InventoryGoldDisplay({ gold }: InventoryGoldDisplayProps) {
  return (
    <div className="flex justify-end">
      <p className="flex items-center gap-2 text-sm text-stone-200 tabular-nums" aria-label={`Gold: ${gold}`}>
        <span>{gold}</span>
        <span className="size-2.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
      </p>
    </div>
  )
}
