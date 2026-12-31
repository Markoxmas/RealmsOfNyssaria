import type { RefObject } from 'react'
import { emptyEquipmentGemSlotTooltipLabel } from '@/lib/items/buildEquipmentGemSlotTooltipLines'
import { itemRarityTextClassName } from '@/lib/items/itemRarityTextClassName'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'
import type { EquipmentTooltipStatLine } from '@/types/items/equipmentTooltipStatLine'

type EquipmentTooltipProps = {
  content: EquipmentTooltipContent
  left: number
  top: number
  tooltipRef: RefObject<HTMLDivElement | null>
}

function restrictionClassName(met: boolean): string {
  return met ? 'text-stone-100' : 'text-red-800'
}

function deltaClassName(direction: EquipmentTooltipStatLine['deltaDirection']): string {
  if (direction === 'up') {
    return 'text-emerald-400'
  }

  if (direction === 'down') {
    return 'text-red-400'
  }

  return 'text-stone-500'
}

function TooltipStatLine({
  line,
  valueClassName,
}: {
  line: EquipmentTooltipStatLine
  valueClassName: string
}) {
  return (
    <p className={`text-sm ${valueClassName}`}>
      {line.text}
      {line.deltaText ? (
        <span className={`ml-1 ${deltaClassName(line.deltaDirection)}`}>{line.deltaText}</span>
      ) : null}
    </p>
  )
}

export function EquipmentTooltip({ content, left, top, tooltipRef }: EquipmentTooltipProps) {
  return (
    <div
      ref={tooltipRef}
      role="tooltip"
      className="pointer-events-none fixed z-[100] w-56 rounded-sm border border-amber-800/50 bg-stone-950/95 px-3 py-2 shadow-lg"
      style={{ left, top }}
    >
      <div className="flex flex-col gap-0.5">
        <p className={`font-serif text-base ${itemRarityTextClassName(content.rarity)}`}>
          {content.name}
        </p>

        {content.tierLabel ? <p className="text-sm text-stone-300">{content.tierLabel}</p> : null}

        {content.gemSlotLines?.map((line, slotIndex) => (
          <TooltipStatLine
            key={`gem-slot-${slotIndex}`}
            line={line}
            valueClassName={
              line.text === emptyEquipmentGemSlotTooltipLabel
                ? 'text-stone-400'
                : 'text-violet-300/95'
            }
          />
        ))}

        {content.stats.map((stat) => (
          <TooltipStatLine key={stat.text} line={stat} valueClassName="text-emerald-300/90" />
        ))}

        {content.levelRestriction ? (
          <p className={`text-sm ${restrictionClassName(content.levelRestriction.met)}`}>
            {content.levelRestriction.label}
          </p>
        ) : null}

        {content.classRestriction ? (
          <p className={`text-sm ${restrictionClassName(content.classRestriction.met)}`}>
            {content.classRestriction.label}
          </p>
        ) : null}

        {content.enchantmentStatLines?.map((line, lineIndex) => (
          <TooltipStatLine
            key={`enchant-stat-${lineIndex}`}
            line={line}
            valueClassName="text-amber-300/95"
          />
        ))}

        {content.infoLines?.map((line) => (
          <p key={line} className="text-sm text-stone-400">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}