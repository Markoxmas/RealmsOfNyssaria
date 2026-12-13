import { ItemHoverTooltip } from '@/components/items/ItemHoverTooltip'
import { ItemTierBadge } from '@/components/items/ItemTierBadge'
import { itemIconUrl } from '@/lib/inventory/itemIconUrl'
import { itemRarityBorderClassName } from '@/lib/items/itemRarityBorderClassName'
import type { UpgradeEquipmentEntry } from '@/types/upgrade/upgradeEquipmentEntry'

type UpgradeEquipmentPickerSlotProps = {
  selectedEntry: UpgradeEquipmentEntry | null
  onOpenPicker: () => void
}

export function UpgradeEquipmentPickerSlot({
  selectedEntry,
  onOpenPicker,
}: UpgradeEquipmentPickerSlotProps) {
  if (selectedEntry === null) {
    return (
      <button
        type="button"
        onClick={onOpenPicker}
        className="flex aspect-square w-28 items-center justify-center rounded-sm border border-dashed border-stone-600/90 bg-stone-950/40 text-3xl leading-none text-stone-400 transition-colors hover:border-amber-700/70 hover:text-amber-100/90"
        aria-label="Choose equipment to upgrade"
      >
        +
      </button>
    )
  }

  const { item } = selectedEntry
  const borderClassName = itemRarityBorderClassName(item.rarity)

  return (
    <ItemHoverTooltip item={item}>
      <button
        type="button"
        onClick={onOpenPicker}
        className={`relative aspect-square w-28 rounded-sm border bg-stone-950/40 p-2 transition-colors hover:border-amber-400/80 ${borderClassName}`}
        aria-label={`${item.name}, change equipment`}
      >
        <img
          src={itemIconUrl(item.icon)}
          alt=""
          className="size-full object-contain"
          draggable={false}
        />
        <ItemTierBadge tier={item.tier} />
        {selectedEntry.location.kind === 'equipped' ? (
          <span className="absolute inset-x-0 bottom-0 bg-stone-950/85 px-1 py-0.5 text-center text-[10px] leading-tight text-amber-100">
            Worn
          </span>
        ) : null}
      </button>
    </ItemHoverTooltip>
  )
}