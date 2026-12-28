import { useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { EquipConsumableModal } from '@/components/skills/EquipConsumableModal'
import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { defaultItemsById } from '@/config/default/loaders/items'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { selectConsumableLoadout } from '@/features/skills/skillsSlice'
import { countItemInSlots } from '@/lib/inventory/countItemInSlots'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import type { ConsumableLoadoutSlotIndex } from '@/types/skills/consumableLoadout'
import { consumableLoadoutSlotCount } from '@/types/skills/consumableLoadoutSlotCount'

export function ConsumableLoadoutBar() {
  const consumableLoadout = useAppSelector(selectConsumableLoadout)
  const [activeSlotIndex, setActiveSlotIndex] = useState<ConsumableLoadoutSlotIndex | null>(null)

  return (
    <section aria-label="Consumable loadout">
      <h2 className="mb-2 text-sm font-medium text-stone-400">Consumables</h2>
      <div className="flex flex-wrap gap-2 rounded-sm border border-dashed border-stone-700/80 bg-stone-950/30 p-3">
        {Array.from({ length: consumableLoadoutSlotCount }, (_, index) => (
          <ConsumableLoadoutSlotCell
            key={index}
            slotIndex={index as ConsumableLoadoutSlotIndex}
            itemId={consumableLoadout[index as ConsumableLoadoutSlotIndex]}
            onSelect={() => setActiveSlotIndex(index as ConsumableLoadoutSlotIndex)}
          />
        ))}
      </div>

      {activeSlotIndex !== null ? (
        <EquipConsumableModal
          slotIndex={activeSlotIndex}
          onClose={() => setActiveSlotIndex(null)}
        />
      ) : null}
    </section>
  )
}

type ConsumableLoadoutSlotCellProps = {
  slotIndex: ConsumableLoadoutSlotIndex
  itemId: string | null
  onSelect: () => void
}

function ConsumableLoadoutSlotCell({
  slotIndex,
  itemId,
  onSelect,
}: ConsumableLoadoutSlotCellProps) {
  const inventorySlots = useAppSelector(selectInventorySlots)
  const item = itemId ? defaultItemsById[itemId] : undefined
  const isEmpty = item === undefined || item.type !== 'consumable'
  const inventoryAmount = itemId ? countItemInSlots(inventorySlots, itemId) : 0

  const button = (
    <button
      type="button"
      onClick={onSelect}
      className={`relative flex size-14 items-center justify-center rounded-sm border bg-stone-950/50 p-1 transition-colors ${
        isEmpty
          ? 'border-stone-700/50 hover:border-stone-500'
          : 'border-stone-700/80 hover:border-stone-500'
      }`}
      aria-label={
        isEmpty
          ? `Empty consumable slot ${slotIndex + 1}`
          : `Consumable slot ${slotIndex + 1}, ${item.name} x${inventoryAmount}`
      }
    >
      {isEmpty ? (
        <span className="text-xs text-stone-600">+</span>
      ) : (
        <>
          <img
            src={itemIconUrl(item.icon)}
            alt=""
            className="size-12 object-contain"
            draggable={false}
          />
          <span className="absolute right-0.5 bottom-0.5 rounded-sm bg-stone-950/85 px-1 text-[10px] leading-4 font-medium text-amber-50 tabular-nums">
            {inventoryAmount}
          </span>
        </>
      )}
    </button>
  )

  if (isEmpty) {
    return button
  }

  return <ItemHoverTooltip item={item}>{button}</ItemHoverTooltip>
}