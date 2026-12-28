import { BattleConsumableSlot } from '@/components/battle/BattleConsumableSlot'
import type { BattleConsumableSlotPlayback } from '@/lib/battle/getBattleConsumablePlaybackState'

type BattleConsumableBarProps = {
  slots: BattleConsumableSlotPlayback[]
  stockByItemId: Record<string, number>
}

export function BattleConsumableBar({ slots, stockByItemId }: BattleConsumableBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {slots.map((slot, index) => (
        <BattleConsumableSlot
          key={`consumable-slot-${index + 1}`}
          slot={slot}
          slotNumber={index + 1}
          stockAmount={slot.itemId ? (stockByItemId[slot.itemId] ?? 0) : 0}
        />
      ))}
    </div>
  )
}