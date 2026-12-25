import { GoldIcon } from '@/components/inventory/GoldIcon'

type InventoryGoldDisplayProps = {
  gold: number
}

export function InventoryGoldDisplay({ gold }: InventoryGoldDisplayProps) {
  return (
    <div className="flex justify-end">
      <p className="flex items-center gap-2 text-sm text-stone-200 tabular-nums" aria-label={`Gold: ${gold}`}>
        <span>{gold}</span>
        <GoldIcon />
      </p>
    </div>
  )
}
