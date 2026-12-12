import type { RefObject } from 'react'
import { emptyEquipmentGemSlotTooltipLabel } from '@/lib/items/buildEquipmentGemSlotTooltipLines'
import { itemRarityTextClassName } from '@/lib/items/itemRarityTextClassName'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'

type EquipmentTooltipProps = {
  content: EquipmentTooltipContent
  left: number
  top: number
  tooltipRef: RefObject<HTMLDivElement | null>
}

function restrictionClassName(met: boolean): string {
  // Darker red for unmet restrictions so unique (bright red) rarity stays distinct.
  return met ? 'text-stone-100' : 'text-red-800'
}

export function EquipmentTooltip({ content, left, top, tooltipRef }: EquipmentTooltipProps) {
  return (
    <div
      ref={tooltipRef}
      role="tooltip"
      className="pointer-events-none fixed z-[100] w-56 rounded-sm border border-amber-800/50 bg-stone-950/95 px-3 py-2 shadow-lg"
      style={{ left, top }}
    >
      <p className={`font-serif text-base ${itemRarityTextClassName(content.rarity)}`}>
        {content.name}
      </p>

      {content.tierLabel ? (
        <p className="mt-0.5 text-sm text-stone-300">{content.tierLabel}</p>
      ) : null}

      {content.gemSlotLines?.map((line, slotIndex) => (
        <p
          key={`gem-slot-${slotIndex}`}
          className={`mt-0.5 text-sm ${
            line === emptyEquipmentGemSlotTooltipLabel
              ? 'text-stone-400'
              : 'text-violet-300/95'
          }`}
        >
          {line}
        </p>
      ))}

      {content.stats.length > 0 ? (
        <ul className="mt-2 flex flex-col gap-0.5 text-sm text-emerald-300/90">
          {content.stats.map((stat) => (
            <li key={stat}>{stat}</li>
          ))}
        </ul>
      ) : null}

      {content.levelRestriction ? (
        <p className={`mt-2 text-sm ${restrictionClassName(content.levelRestriction.met)}`}>
          {content.levelRestriction.label}
        </p>
      ) : null}

      {content.classRestriction ? (
        <p className={`mt-2 text-sm ${restrictionClassName(content.classRestriction.met)}`}>
          {content.classRestriction.label}
        </p>
      ) : null}

      {content.enchantmentStatLines?.map((line, lineIndex) => (
        <p key={`enchant-stat-${lineIndex}`} className="mt-1 text-sm text-amber-300/95">
          {line}
        </p>
      ))}

      {content.infoLines?.map((line) => (
        <p key={line} className="mt-2 text-sm text-stone-400">
          {line}
        </p>
      ))}
    </div>
  )
}
