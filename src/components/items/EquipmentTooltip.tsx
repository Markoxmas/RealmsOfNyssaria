import type { RefObject } from 'react'
import type { EquipmentTooltipContent } from '@/types/items/equipmentTooltipContent'

type EquipmentTooltipProps = {
  content: EquipmentTooltipContent
  left: number
  top: number
  tooltipRef: RefObject<HTMLDivElement | null>
}

export function EquipmentTooltip({ content, left, top, tooltipRef }: EquipmentTooltipProps) {
  return (
    <div
      ref={tooltipRef}
      role="tooltip"
      className="pointer-events-none fixed z-[100] w-56 rounded-sm border border-amber-800/50 bg-stone-950/95 px-3 py-2 shadow-lg"
      style={{ left, top }}
    >
      <p className="font-serif text-base text-amber-100">{content.name}</p>

      {content.stats.length > 0 ? (
        <ul className="mt-2 flex flex-col gap-0.5 text-sm text-emerald-300/90">
          {content.stats.map((stat) => (
            <li key={stat}>{stat}</li>
          ))}
        </ul>
      ) : null}

      {content.classRestriction ? (
        <p className="mt-2 text-sm text-stone-300">Requires {content.classRestriction}</p>
      ) : null}
    </div>
  )
}
