import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { defaultItemsById } from '@/config/default/loaders/items'
import { equipmentSlotLabel } from '@/lib/character/equipmentSlotLabel'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { resolveEquipmentStackItem } from '@/lib/inventory/resolveInventorySlotItem'
import { getItemRarity } from '@/lib/items/getItemRarity'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { EquipmentSlot } from '@/types/character/equipmentSlot'
import type { EquipmentSlotId } from '@/types/character/equipmentSlotId'

type CharacterEquipmentSlotProps = {
  slotId: EquipmentSlotId
  slot: EquipmentSlot
  onSelect: (slotId: EquipmentSlotId) => void
}

export function CharacterEquipmentSlot({ slotId, slot, onSelect }: CharacterEquipmentSlotProps) {
  const label = equipmentSlotLabel(slotId)
  const item = slot
    ? resolveEquipmentStackItem(slot.itemId, defaultItemsById, slot.equipmentCustomization)
    : undefined
  const isEmpty = slot === null
  const borderClassName = isEmpty
    ? 'border-stone-700/70 hover:border-stone-500'
    : itemRarityBorderClassName(getItemRarity(item))

  return (
    <div className="flex w-16 flex-col items-center gap-1">
      <ItemHoverTooltip item={item} className="w-full">
        <button
          type="button"
          onClick={() => onSelect(slotId)}
          className={`relative flex aspect-square w-full items-center justify-center rounded-sm border bg-stone-950/40 p-1 transition-colors ${borderClassName}`}
          aria-label={isEmpty ? `${label}, empty` : `${label}, ${item?.name ?? slot.itemId}`}
        >
          {item ? (
            <>
              <img
                src={itemIconUrl(item.icon)}
                alt=""
                className="size-full object-contain"
                draggable={false}
              />
              {item.type === 'equipment' ? <ItemTierBadge tier={item.tier} /> : null}
            </>
          ) : null}
        </button>
      </ItemHoverTooltip>
      <span className="text-center text-[10px] leading-tight text-stone-400">{label}</span>
    </div>
  )
}
