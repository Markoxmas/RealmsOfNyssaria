import { defaultGameConfig } from '@/config/default/loaders/game'
import { defaultItemsById } from '@/config/default/loaders/items'
import { buildEquipmentEnchantmentTooltipLines } from '@/lib/items/buildEquipmentEnchantmentTooltipLines'
import { formatCharacterItemStatBonusTooltipLine } from '@/lib/items/formatCharacterItemStatBonus'
import { emptyEquipmentGemSlotTooltipLabel } from '@/lib/items/buildEquipmentGemSlotTooltipLines'
import { scaleSocketedGemBonusForFusion } from '@/lib/upgrade/scaleSocketedGemBonusForFusion'
import type { EquipmentItem, Item } from '@/types/items/item'
import type { UpgradeExtractSelection } from '@/types/upgrade/upgradeExtractSelection'

type UpgradeEquipmentDetailsProps = {
  item: EquipmentItem
  extractSelection: UpgradeExtractSelection | null
  onExtractSelectionChange: (selection: UpgradeExtractSelection | null) => void
}

function gemLineLabel(item: EquipmentItem, itemsById: Record<string, Item>, slotIndex: number): string {
  const gemId = item.gems[slotIndex]
  if (gemId === undefined) {
    return emptyEquipmentGemSlotTooltipLabel
  }

  const gemItem = itemsById[gemId]
  if (gemItem?.type !== 'gem') {
    return emptyEquipmentGemSlotTooltipLabel
  }

  const fusionStatIncreasePercent = defaultGameConfig.equipment.fusionStatIncreasePercent
  return formatCharacterItemStatBonusTooltipLine(
    scaleSocketedGemBonusForFusion(gemItem.bonus, item, fusionStatIncreasePercent),
  )
}

function lineSelectedClassName(selected: boolean): string {
  return selected ? ' ring-1 ring-amber-400/90 rounded-sm px-1' : ''
}

export function UpgradeEquipmentDetails({
  item,
  extractSelection,
  onExtractSelectionChange,
}: UpgradeEquipmentDetailsProps) {
  const enchantmentLines = buildEquipmentEnchantmentTooltipLines(item, defaultItemsById)
  const hasEnchantment = item.enchantment !== undefined
  const enchantmentSelected = extractSelection?.kind === 'enchantment'

  function handleGemLineClick(slotIndex: number, filled: boolean) {
    if (!filled) {
      return
    }

    onExtractSelectionChange(
      extractSelection?.kind === 'gem' && extractSelection.gemSlotIndex === slotIndex
        ? null
        : { kind: 'gem', gemSlotIndex: slotIndex },
    )
  }

  function handleEnchantmentClick() {
    if (!hasEnchantment) {
      return
    }

    onExtractSelectionChange(enchantmentSelected ? null : { kind: 'enchantment' })
  }

  return (
    <div className="flex flex-col items-center gap-0.5 text-center text-sm">
      {item.gemSlots > 0
        ? Array.from({ length: item.gemSlots }, (_, slotIndex) => {
            const line = gemLineLabel(item, defaultItemsById, slotIndex)
            const filled = line !== emptyEquipmentGemSlotTooltipLabel
            const selected =
              extractSelection?.kind === 'gem' && extractSelection.gemSlotIndex === slotIndex

            if (!filled) {
              return (
                <p key={`gem-line-${slotIndex}`} className="text-stone-400">
                  {line}
                </p>
              )
            }

            return (
              <button
                key={`gem-line-${slotIndex}`}
                type="button"
                onClick={() => handleGemLineClick(slotIndex, filled)}
                className={`text-violet-300/95${lineSelectedClassName(selected)}`}
                aria-pressed={selected}
              >
                {line}
              </button>
            )
          })
        : null}

      {hasEnchantment ? (
        <button
          type="button"
          onClick={handleEnchantmentClick}
          className={`flex flex-col items-center gap-0.5${lineSelectedClassName(enchantmentSelected)}`}
          aria-pressed={enchantmentSelected}
        >
          {enchantmentLines.map((line, index) => (
            <span key={`enchant-line-${index}`} className="text-amber-300/95">
              {line}
            </span>
          ))}
        </button>
      ) : (
        <p className="text-stone-400">No enchantment yet</p>
      )}
    </div>
  )
}