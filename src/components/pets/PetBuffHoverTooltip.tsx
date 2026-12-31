import type { ReactNode } from 'react'
import { formatPetBuffAbilityStatLines } from '@/lib/pets/formatPetBuffAbilityStatLines'
import type { PetBuffAbility } from '@/types/pets/petBuffAbility'

type PetBuffHoverTooltipProps = {
  ability: PetBuffAbility
  petName?: string
  className?: string
  children: ReactNode
}

export function PetBuffHoverTooltip({
  ability,
  petName,
  className,
  children,
}: PetBuffHoverTooltipProps) {
  const statLines = formatPetBuffAbilityStatLines(ability)

  return (
    <span className={`group relative inline-flex ${className ?? ''}`}>
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 hidden w-max max-w-xs -translate-x-1/2 rounded-sm border border-stone-600/90 bg-stone-950 px-3 py-2 text-left shadow-lg group-hover:block group-focus-within:block"
      >
        <span className="block font-medium text-amber-50">{ability.name}</span>
        {petName ? <span className="mt-0.5 block text-xs text-stone-500">From {petName}</span> : null}
        <span className="mt-1 block text-xs leading-relaxed text-stone-300">{ability.description}</span>
        {statLines.length > 0 ? (
          <ul className="mt-2 space-y-0.5 text-xs text-emerald-300/90">
            {statLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
      </span>
    </span>
  )
}