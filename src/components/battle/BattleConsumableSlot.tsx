import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { defaultItemsById } from '@/config/default/loaders/items'
import { formatBattleConsumableCooldownLabel } from '@/lib/battle/getBattleConsumablePlaybackState'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { BattleConsumableSlotPlayback } from '@/lib/battle/getBattleConsumablePlaybackState'

type BattleConsumableSlotProps = {
  slot: BattleConsumableSlotPlayback
  slotNumber: number
  stockAmount: number
}

export function BattleConsumableSlot({ slot, slotNumber, stockAmount }: BattleConsumableSlotProps) {
  const item = slot.itemId ? defaultItemsById[slot.itemId] : undefined
  const cooldownLabel = formatBattleConsumableCooldownLabel(slot.cooldownRemainingMs)
  const onCooldown = cooldownLabel !== null
  const isEmpty = !item || item.type !== 'consumable'

  const slotContent = (
    <div
      className="relative flex size-14 items-center justify-center overflow-hidden rounded-sm border border-stone-700/80 bg-stone-950/80"
      aria-label={
        isEmpty
          ? `Empty consumable slot ${slotNumber}`
          : `${item.name}, ${stockAmount} in bag${cooldownLabel ? `, ${cooldownLabel}s cooldown` : ''}`
      }
    >
      {isEmpty ? (
        <span className="text-xs text-stone-600">+</span>
      ) : (
        <>
          <img
            src={itemIconUrl(item.icon)}
            alt=""
            className={`size-12 object-contain ${onCooldown ? 'opacity-40 grayscale' : ''}`}
          />
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {stockAmount}
          </span>
          {onCooldown ? (
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-semibold tabular-nums text-amber-50">
              {cooldownLabel}
            </span>
          ) : null}
        </>
      )}
    </div>
  )

  if (isEmpty || !item) {
    return slotContent
  }

  return (
    <ItemHoverTooltip item={item} className="inline-flex">
      {slotContent}
    </ItemHoverTooltip>
  )
}