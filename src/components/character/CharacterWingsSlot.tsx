import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { equipmentSlotLabel } from '@/lib/character/equipmentSlotLabel'
import { equipmentWingsSlotId } from '@/lib/character/equipmentSlotIds'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { EquipmentSlot } from '@/types/character/equipmentSlot'

/** Wings slot is larger than standard gear slots (w-16) and keeps a fixed footprint. */
const wingsSlotSizeClassName = 'h-24 w-24'

type CharacterWingsSlotProps = {
  slot: EquipmentSlot
  onSelect: () => void
}

export function CharacterWingsSlot({ slot, onSelect }: CharacterWingsSlotProps) {
  const label = equipmentSlotLabel(equipmentWingsSlotId)
  const item = slot?.item
  const isEmpty = slot === null
  const borderClassName = isEmpty
    ? 'border-stone-700/70 hover:border-stone-500'
    : itemRarityBorderClassName(getItemRarity(item))

  return (
    <div className={`flex shrink-0 flex-col items-center gap-1 ${wingsSlotSizeClassName}`}>
      <ItemHoverTooltip item={item} className={wingsSlotSizeClassName}>
        <button
          type="button"
          onClick={onSelect}
          className={`relative flex ${wingsSlotSizeClassName} items-center justify-center rounded-sm border border-dashed bg-stone-950/40 p-2 transition-colors ${borderClassName}`}
          aria-label={isEmpty ? `${label}, empty` : `${label}, ${item?.name ?? ''}`}
        >
          {item ? (
            <img
              src={itemIconUrl(item.icon)}
              alt=""
              className="size-full object-contain"
              draggable={false}
            />
          ) : (
            <span className="text-xs text-stone-600">+</span>
          )}
        </button>
      </ItemHoverTooltip>
      <span className="text-center text-[10px] leading-tight text-stone-400">{label}</span>
    </div>
  )
}